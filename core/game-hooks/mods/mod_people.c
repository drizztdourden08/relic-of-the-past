/* @layer core-game-hooks @kind native */
// People that mods bring along, with a picture and words of their own.
//
// They are sprites of a type the game never uses: it has no handler for it and would stop there. So every
// sprite of that type is one of these. Which one it is stands in its subtype, which a room's list of
// sprites can hold. Without its mod the sprite is taken off the screen.
//
// The person stands, turns to the player when it has pictures for that, blocks his way and speaks when he
// presses the button in front of it. The words are a line of the mod (mod_lines.h). A rule may choose
// another line at that moment, or move the person itself (kModHook_Sprite).
//
// The picture is a cast member of the sprite pack table (sprite_replace.h): its cells are numbered like a
// page of sixteen tiles across, frame beside frame, so it takes no room in the game's own picture memory.
#include "../game_hooks_internal.h"
#include "mod_hooks.h"
#include "mod_lines.h"
#include "mod_people.h"
#include "src/player.h"
#include "src/sprite.h"
#include "src/sprite_main.h"

enum { kPersonType = 0x03,
       kMostPeople = 28,
       kPersonBytes = 8,
       kLowCodes = 7,
       kFramesAcross = 8,
       kTilesAcross = 16,
       kLarge = 2,
       kMostParts = 3,
       kActive = 9,
       kPaletteRow = 3 << 1,
       kSolidBox = 0x07,
       kHasShadow = 0x10,
       kLives = 255,
       kNoHarm = 0x40,
       kStaysWhenAway = 0x80,
       kSaid = 0x100,
       kFacesDown = 2 };

// One person as the host packs it: the line, the height in pixels (16, 24 or 32), the ways it has
// pictures for (1 or 4: right, left, down, up), the frames of each way, how long a frame stays, and two spare.
typedef struct Person {
  uint16 line;
  uint8 height, ways, frames, pace, spare[2];
} Person;

static Person g_people[kMostPeople];
static int g_count;

EMSCRIPTEN_KEEPALIVE
int WasmSetModPeople(const uint8 *bytes, int size) {
  g_count = 0;
  if (bytes == NULL || size <= 0 || size % kPersonBytes != 0 || size / kPersonBytes > kMostPeople) return 0;
  memcpy(g_people, bytes, (size_t)size);
  for (int i = 0; i < size / kPersonBytes; i++) {
    const Person *p = &g_people[i];
    int frames = p->ways * p->frames;
    if ((p->height != 16 && p->height != 24 && p->height != 32) || (p->ways != 1 && p->ways != 4)) return 0;
    if (p->frames == 0 || p->pace == 0 || frames > (p->height == 32 ? kFramesAcross : 2 * kFramesAcross)) return 0;
  }
  return g_count = size / kPersonBytes;
}

bool ModPeople_Any(void) {
  return g_count != 0 && (g_wanted_gate_words[3] & kFeatures3_VanillaSafe) == 0;
}

bool ModPeople_Is(int k) { return sprite_type[k] == kPersonType; }

// A room's list cannot hold a subtype whose three low bits are all set: the game reads an overlord there.
int ModPeople_Number(int k) {
  int code = sprite_subtype[k] & 0x1f;
  return (code & kLowCodes) == kLowCodes ? kMostPeople : code - (code >> 3);
}

static uint8 CodeOf(int number) { return (uint8)(number + number / kLowCodes); }

static void Settle(int k) {
  sprite_state[k] = kActive;
  sprite_D[k] = kFacesDown;
  sprite_flags2[k] = kMostParts;
  sprite_flags3[k] = kNoHarm | kHasShadow | kPaletteRow;
  sprite_oam_flags[k] = kPaletteRow;
  sprite_flags4[k] = kSolidBox;
  sprite_flags5[k] = 0;
  sprite_defl_bits[k] = kStaysWhenAway;
  sprite_bump_damage[k] = 0;
  sprite_health[k] = kLives;
  sprite_ignore_projectile[k] = 1;
}

static void Draw(int k, const Person *p) {
  int way = p->ways == 1 ? 0 : sprite_D[k] & 3;
  int frame = way * p->frames + (frame_counter / p->pace) % p->frames;
  int first = (frame / kFramesAcross) * (p->height / 8) * kTilesAcross + frame % kFramesAcross * 2;
  DrawMultipleData parts[kMostParts] = {{0, (int8)(16 - p->height), (uint16)first, kLarge}};
  int count = 1, below = first + 2 * kTilesAcross;
  if (p->height == 32) {
    parts[count++] = (DrawMultipleData){0, 0, (uint16)below, kLarge};
  } else if (p->height == 24) {
    parts[count++] = (DrawMultipleData){0, 8, (uint16)below, 0};
    parts[count++] = (DrawMultipleData){8, 8, (uint16)(below + 1), 0};
  }
  PrepOamCoordsRet info;
  Sprite_DrawMultiplePlayerDeferred(k, parts, count, &info);
  SpriteDraw_Shadow(k, &info);
}

static void Speak(int k, const Person *p) {
  if (!Mods_LineExists(p->line) || !(Sprite_ShowSolicitedMessage(k, p->line) & kSaid)) return;
  int line = Mods_Talk(ModPeople_Number(k), p->line);
  if (Mods_LineExists(line) || DialogueLineExists(line)) dialogue_message_index = (uint16)line;
}

void ModPeople_Run(int k) {
  if (sprite_state[k] == 0) return;
  int number = ModPeople_Number(k);
  if (!ModPeople_Any() || number >= g_count) {
    sprite_state[k] = 0;
    return;
  }
  if (sprite_state[k] != kActive || sprite_health[k] != kLives) Settle(k);
  const Person *p = &g_people[number];
  Draw(k, p);
  if (Sprite_ReturnIfInactive(k)) return;
  if (p->ways != 1) sprite_D[k] = Sprite_DirectionToFaceLink(k, NULL);
  Sprite_BehaveAsBarrier(k);
  Speak(k, p);
}

void ModPeople_Place(int number, int x, int y) {
  if (number < 0 || number >= g_count) return;
  SpriteSpawnInfo info;
  int k = Sprite_SpawnDynamically(0, kPersonType, &info);
  if (k < 0) return;
  Sprite_SetX(k, (uint16)x);
  Sprite_SetY(k, (uint16)y);
  sprite_subtype[k] = CodeOf(number);
  sprite_floor[k] = link_is_on_lower_level;
  Settle(k);
}
