/* @layer core-game-hooks @kind native */
#include "gba_ending_internal.h"

#include "src/sprite_main.h"

/**
 * What the cast does while a scene of the cartridge's ending plays.
 *
 * The cartridge has one routine a scene (table 0x081709AC, the odd entries from 0x29). They all
 * walk the sprite slots from 15 down and run each sprite's own code with the player placed where
 * the sprite should look or walk, and they differ in a few things the table below holds: where
 * that point is, which timers they count, and whether a sprite is held awake or may die. The
 * parts only one scene has are in gba_ending_script_events.c.
 */

enum {
  kHasLink = 1,
  kSway = 2,
  kGarnish = 4,
  kMayDie = 8,
  kTidy = 16,
  kAux1 = 1,
  kAux2 = 2,
  kAux3 = 4,
  kAux4 = 8,
  kActive = 9,
  kDying = 6,
  kExploding = 4,
  kLastRoomScene = 15,
};

typedef struct Script {
  uint16 x, y;
  uint8 flags, timers;
} Script;

static const Script kScripts[kEndingScenes] = {
  {0, 0, 0, 0},                                                  // 0x080BB7E0
  {0x778, 0xefa, kHasLink | kTidy, kAux1},                       // 0x080BB928
  {0x78, 200, kHasLink | kTidy, 0},                              // 0x080BBC04
  {500, 0x79c, kHasLink | kTidy, kAux4},                         // 0x080BBDE4
  {0xcbc, 0xe20, kHasLink | kGarnish | kMayDie, 0},              // 0x080BC004
  {0, 0, kTidy, 0},                                              // 0x080BD95C
  {0xf08, 0xf8, kHasLink | kGarnish | kTidy, kAux1 | kAux2},     // 0x080BC244
  {0, 0, 0, 0},                                                  // 0x080BD9A4
  {0, 0, kTidy, 0},                                              // 0x080BC4E4
  {0, 0, kTidy, kAux1 | kAux2 | kAux3},                          // 0x080BC5B0
  {0xc80, 0x180, kHasLink | kGarnish | kMayDie, kAux1},          // 0x080BC76C
  {0x1370, 0x5a0, kHasLink | kGarnish | kTidy, kAux1},           // 0x080BC920
  {0, 0, kGarnish | kTidy, kAux1 | kAux2 | kAux4},               // 0x080BCAC0
  {0x1d50, 0x1aa0, kHasLink | kSway | kGarnish | kTidy, 0},      // 0x080BCBF4
  {0x50, 0x1390, kHasLink | kSway | kGarnish | kMayDie, kAux4},  // 0x080BCD38
  {0, 0, kGarnish | kMayDie, kAux4},                             // 0x080BCFA8
  {0x1a50, 0x180, kHasLink | kSway | kGarnish | kTidy, 0},       // 0x080BD17C
  {0x178, 0x80, kHasLink | kGarnish | kTidy, kAux1 | kAux2 | kAux4},  // 0x080BD300
};

static void MakeCurrent(int k) {
  cur_object_index = k;
  Oam_AllocateFromRegionA(((sprite_flags2[k] & 0x1f) + 1) * 4);
  Sprite_Get16BitCoords(k);
}

void GbaEnding_RunSprite(int k, bool forced) {
  MakeCurrent(k);
  if (forced)
    sprite_state[k] = kActive;
  GbaEndingActor_Run(k);
}

static void CountTimers(int k, uint8 timers) {
  if (timers & kAux1 && sprite_delay_aux1[k]) sprite_delay_aux1[k]--;
  if (timers & kAux2 && sprite_delay_aux2[k]) sprite_delay_aux2[k]--;
  if (timers & kAux3 && sprite_delay_aux3[k]) sprite_delay_aux3[k]--;
  if (timers & kAux4 && sprite_delay_aux4[k]) sprite_delay_aux4[k]--;
}

static void Drop(int k) {
  sprite_state[k] = 0;
  sprite_type[k] = 0;
}

// A sprite that may die goes through its own death; anything else that is not awake is dropped.
static void RunMortal(int scene, int k) {
  if (sprite_state[k] == kActive) {
    GbaEnding_RunSprite(k, false);
    GbaEndingScript_After(scene, k);
  } else if (sprite_state[k] == kDying) {
    MakeCurrent(k);
    SpriteModule_Die(k);
  } else if (sprite_state[k] == kExploding && scene == kLastRoomScene) {
    MakeCurrent(k);
    sprite_obj_prio[k] |= 0x30;
    SpriteModule_Explode(k);
  } else {
    Drop(k);
  }
}

// In front of the ground or, one floor down, between the layers: what the engine gives every sprite
// before its code runs in play. Nothing else here does it, and a sprite without it is hidden.
// The monkey and its money carry their own in their colour byte, which the drawing code mixes in.
static void SetPriority(int k) {
  uint8 level = sprite_oam_flags[k] & 0x30 ? 0 : sprite_floor[k] ? 0x10
                                                                 : 0x20;
  sprite_obj_prio[k] = sprite_obj_prio[k] & 0xcf | level;
}

static uint16 InUse(void) {
  uint16 slots = 0;
  for (int k = 15; k >= 0; k--)
    slots |= (sprite_state[k] != 0) << k;
  return slots;
}

// A sprite another one took, such as a stolen rupee or a caught bomb, leaves its slot at once: the
// loop would wake it again next frame.
static void Tidy(uint16 before) {
  for (int k = 15; k >= 0; k--)
    if (before >> k & 1 && sprite_state[k] == 0)
      sprite_type[k] = 0;
}

static void RunOne(int scene, int k, const Script *script) {
  CountTimers(k, script->timers);
  SetPriority(k);
  if (script->flags & kHasLink) {
    link_x_coord = script->x + (script->flags & kSway ? kSinusLookupTable[frame_counter] >> 2 : 0);
    link_y_coord = script->y;
  }
  GbaEndingScript_Before(scene, k);
  if (script->flags & kMayDie) {
    RunMortal(scene, k);
    return;
  }
  uint16 before = InUse() | 1 << k;
  GbaEnding_RunSprite(k, true);
  GbaEndingScript_After(scene, k);
  if (script->flags & kTidy)
    Tidy(before);
}

void GbaEnding_RunSprites(int scene) {
  const Script *script = &kScripts[scene];
  uint16 x = link_x_coord, y = link_y_coord;
  submodule_index = 0;
  GbaEndingScript_Start(scene);
  if (script->flags & kGarnish)
    Garnish_ExecuteUpperSlots();
  for (int k = 15; k >= 0; k--)
    if (sprite_type[k] || (scene == kLastRoomScene && sprite_state[k] == kExploding))
      RunOne(scene, k, script);
  if (script->flags & kGarnish)
    Garnish_ExecuteLowerSlots();
  GbaEndingScript_Timed(scene);
  // Nobody is there to read: a boss that opens its text gets no text box.
  main_module_index = kEndingCreditsModule;
  link_x_coord = x;
  link_y_coord = y;
}
