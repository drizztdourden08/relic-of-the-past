/* @layer core-game-hooks @kind native */
// The switch of the mods: what the host asked for, what this frame runs under, and the one call to the
// host (mod_hooks.h).
//
// A table of a mod answers first (mod_answers.h). The answer of its rules comes from a function on the module object of this core, onModHook(hook, value, about). A
// page can hold a second core that plays a race again, and each of them asks its own rules.
#include "../calculation.h"
#include "../fluid/fluid_state.h"
#include "../game_hooks_internal.h"
#include "mod_answers.h"
#include "mod_hooks.h"

enum { kSpriteTypes = 256,
       kWordBits = 32 };

static uint32 g_wanted, g_host, g_live, g_last_frame;
static uint32 g_sprite_types[kSpriteTypes / kWordBits];

// |hooks| is a set of kModHook_* bits, 0 for the plain game. It takes effect with the next frame.
EMSCRIPTEN_KEEPALIVE
void WasmSetModHooks(uint32 hooks) {
  g_wanted = hooks & kModHook_All;
}

// The places the last frame ran under, so 0 under Vanilla Safe whatever was asked for.
EMSCRIPTEN_KEEPALIVE
uint32 WasmGetModHooks(void) {
  return g_last_frame;
}

// The game's memory, which the rules read and write from the host. 0 while no mod asked for a place.
EMSCRIPTEN_KEEPALIVE
const uint8 *WasmGetModRam(void) {
  return g_wanted ? g_ram : NULL;
}

// Whether a mod wants to move the sprites of |type| itself. It counts only with kModHook_Sprite.
EMSCRIPTEN_KEEPALIVE
void WasmSetModSprite(int type, int on) {
  if (type < 0 || type >= kSpriteTypes) return;
  uint32 bit = 1u << (type % kWordBits);
  uint32 *word = &g_sprite_types[type / kWordBits];
  *word = on ? *word | bit : *word & ~bit;
}

void Mods_Open(void) {
  bool safe = (g_wanted_gate_words[3] & kFeatures3_VanillaSafe) != 0;
  g_host = safe ? 0 : g_wanted;
  g_live = g_last_frame = safe ? 0 : g_wanted | ModAnswers_Hooks();
}

void Mods_Close(void) {
  g_live = 0;
}

// A sleeping copy of the core has no host to ask.
bool Mods_Wants(uint32 hook) {
  return (g_live & hook) != 0 && !Calculation_IsRunning() && !Fluid_IsSleeping();
}

bool Mods_WantsAtChip(uint32 hook) {
  return (g_last_frame & hook) != 0 && !Calculation_IsRunning();
}

bool Mods_WantsSprite(uint8 type) {
  return Mods_Wants(kModHook_Sprite) && (g_sprite_types[type / kWordBits] & (1u << (type % kWordBits))) != 0;
}

int Mods_Ask(uint32 hook, int value, int about) {
  value = ModAnswers_For(hook, value, about);
  if (!(g_host & hook)) return value;
  return EM_ASM_INT({ return Module['onModHook'] ? Module['onModHook']($0, $1, $2) : $1; }, hook, value, about);
}
