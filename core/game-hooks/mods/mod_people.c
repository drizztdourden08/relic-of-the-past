/* @layer core-game-hooks @kind native */
// People and enemies that mods bring along, with a picture of their own.
//
// They are sprites of a type no room of the game uses, so every sprite of that type is one of these. Which
// one it is stands in its subtype, which a room's list of sprites can hold. Without its mod the sprite is
// taken off the screen. Freezing, falling, drowning and dying are the game's own.
//
// A person stands, turns to the player when it has pictures for that, blocks his way and speaks a line of the
// mod (mod_lines.h) when he presses the button in front of it. An enemy stays, wanders or follows him, hurts
// by touch, takes blows as a common soldier does and leaves what its pack of prizes holds. A rule may choose
// another line, or move either of them itself (kModHook_Sprite).
//
// The picture is a cast member of the sprite pack table (sprite_replace.h): its cells are numbered like a
// page of sixteen tiles across, frame beside frame, so it takes no room in the game's own picture memory.
#include "../game_hooks_internal.h"
#include "mod_enemy.h"
#include "mod_hooks.h"
#include "mod_lines.h"
#include "mod_people.h"
#include "src/player.h"
#include "src/sprite.h"
#include "src/sprite_main.h"

enum { kPersonType = 0x03,
       kCommonSoldier = 0x41,
       kMostPeople = 28,
       kLowCodes = 7,
       kFramesAcross = 8,
       kTilesAcross = 16,
       kLarge = 2,
       kMostParts = 3,
       kFallsInRoom = 5,
       kOverTheEdge = 0x40,
       kActive = 9,
       kPaletteRow = 3 << 1,
       kSolidBox = 0x07,
       kHasShadow = 0x10,
       kNeverHurt = 0x40,
       kHarmless = 0x80,
       kBodyOfSoldier = 0x60,
       kFallsWhenKnocked = 1,
       kStaysWhenAway = 0x80,
       kLives = 255,
       kSaid = 0x100,
       kFacesDown = 2 };

static ModPerson g_people[kMostPeople];
static int g_count;

static bool IsSound(const ModPerson *p) {
  if ((p->height != 16 && p->height != 24 && p->height != 32) || (p->ways != 1 && p->ways != 4)) return false;
  if (p->frames == 0 || p->pace == 0 || p->kind >= kKinds || p->health == 0 || p->harm > 7 || p->prizes > 7) return false;
  return p->ways * p->frames <= (p->height == 32 ? kFramesAcross : 2 * kFramesAcross);
}

EMSCRIPTEN_KEEPALIVE
int WasmSetModPeople(const uint8 *bytes, int size) {
  int count = size / (int)sizeof(ModPerson);
  g_count = 0;
  if (bytes == NULL || size <= 0 || size % sizeof(ModPerson) != 0 || count > kMostPeople) return 0;
  memcpy(g_people, bytes, (size_t)size);
  for (int i = 0; i < count; i++)
    if (!IsSound(&g_people[i])) return 0;
  return g_count = count;
}

bool ModPeople_Any(void) {
  return g_count != 0 && (g_wanted_gate_words[3] & kFeatures3_VanillaSafe) == 0;
}

bool ModPeople_Is(int k) { return sprite_type[k] == kPersonType; }

bool ModPeople_FallsDeep(int k) {
  if (sprite_state[k] != kFallsInRoom || sprite_delay_main[k] >= kOverTheEdge) return false;
  Sprite_Func8(k);
  return true;
}

// A room's list cannot hold a subtype whose three low bits are all set: the game reads an overlord there.
int ModPeople_Number(int k) {
  int code = sprite_subtype[k] & 0x1f;
  return (code & kLowCodes) == kLowCodes ? kMostPeople : code - (code >> 3);
}

static uint8 CodeOf(int number) { return (uint8)(number + number / kLowCodes); }

static const ModPerson *PersonOf(int k) {
  int number = ModPeople_Number(k);
  return ModPeople_Any() && number < g_count ? &g_people[number] : NULL;
}

static void Settle(int k, const ModPerson *p) {
  bool friendly = p->kind == kPerson;
  sprite_D[k] = kFacesDown;
  sprite_flags2[k] = kMostParts | (friendly ? kHarmless : 0);
  sprite_flags3[k] = kHasShadow | kPaletteRow | (friendly ? kNeverHurt : 0);
  sprite_oam_flags[k] = kPaletteRow;
  sprite_flags4[k] = friendly ? kSolidBox : 0;
  sprite_flags[k] = friendly ? 0 : kBodyOfSoldier | kFallsWhenKnocked;
  sprite_flags5[k] = p->prizes;
  sprite_defl_bits[k] = friendly ? kStaysWhenAway : 0;
  sprite_bump_damage[k] = p->harm;
  sprite_health[k] = friendly ? kLives : p->health;
  sprite_ignore_projectile[k] = friendly;
}

static void Draw(int k, const ModPerson *p) {
  int way = p->ways == 1 ? 0 : sprite_D[k] & 3;
  bool still = p->kind != kPerson && (sprite_x_vel[k] | sprite_y_vel[k]) == 0;
  int frame = way * p->frames + (still ? 0 : (frame_counter / p->pace) % p->frames);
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

static void Speak(int k, const ModPerson *p) {
  if (!Mods_LineExists(p->line) || !(Sprite_ShowSolicitedMessage(k, p->line) & kSaid)) return;
  int line = Mods_Talk(ModPeople_Number(k), p->line);
  if (Mods_LineExists(line) || DialogueLineExists(line)) dialogue_message_index = (uint16)line;
}

static void StandAsPerson(int k, const ModPerson *p) {
  if (p->ways != 1) sprite_D[k] = Sprite_DirectionToFaceLink(k, NULL);
  Sprite_BehaveAsBarrier(k);
  Speak(k, p);
}

void GameHook_PrepareModPerson(int k) {
  const ModPerson *p = PersonOf(k);
  if (p == NULL) sprite_state[k] = 0;
  else Settle(k, p);
}

void GameHook_RunModPerson(int k) {
  const ModPerson *p = PersonOf(k);
  if (p == NULL) {
    sprite_state[k] = 0;
    return;
  }
  Draw(k, p);
  if (Sprite_ReturnIfInactive(k)) return;
  if (p->kind == kPerson) StandAsPerson(k, p);
  else ModEnemy_Move(k, p);
}

void ModPeople_Place(int number, int x, int y) {
  if (!ModPeople_Any() || number < 0 || number >= g_count) return;
  SpriteSpawnInfo info;
  int k = Sprite_SpawnDynamically(0, kPersonType, &info);
  if (k < 0) return;
  Sprite_SetX(k, (uint16)x);
  Sprite_SetY(k, (uint16)y);
  sprite_subtype[k] = CodeOf(number);
  sprite_floor[k] = link_is_on_lower_level;
  Settle(k, &g_people[number]);
}

uint8 ModPeople_Blow(int k, int weapon, uint8 damage) {
  if (!ModPeople_Is(k)) return damage;
  return kEnemyDamages[weapon * 8 | enemy_damage_data[kCommonSoldier * 16 | weapon]];
}
