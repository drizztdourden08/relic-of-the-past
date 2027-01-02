/* @layer core-game-hooks @kind native */
// What the rules of a mod ask the game to do: give an item, open a box of text, put a sprite down, open a
// door, enter a room. The host writes the wishes into this list while a place is asked (mod_hooks.h), and the end of the
// frame carries them out. They are no calls of the host, so the check of a race, which runs the same rules
// again, does each one once.
//
// A wish the game cannot take now, in a cutscene or with a full table of sprites, is dropped. The rules can
// see beforehand whether the player is free. A wish the host marks waits instead, for
// what a rule asks for as he enters a room, gets an item, hears a person or defeats an enemy: he is seldom
// free at that moment. It is carried out afterwards, one wish a frame.
#include "../game_hooks_internal.h"
#include "../receipt_now.h"
#include "../session_marks.h"
#include "../shared_progress.h"
#include "mod_enter.h"
#include "mod_hooks.h"
#include "mod_items.h"
#include "mod_lines.h"
#include "mod_people.h"
#include "src/player.h"
#include "src/sprite.h"

enum { kMostMoves = 16,
       kDoors = 16,
       kSpriteTypes = 243,
       kMove_Give = 1,
       kMove_Say = 2,
       kMove_Spawn = 3,
       kMove_OpenDoor = 4,
       kMove_Enter = 5,
       kMove_Person = 6,
       kMove_Item = 7,
       kMove_Waits = 0x100 };

// Sprites that work only in the scene they were made for. Put down anywhere else they stop the core or never
// give the frame back, tried one by one in three places.
static const uint8 kBoundToTheirScene[] = {0x03, 0x2d, 0x54, 0xae, 0xaf, 0xb0, 0xb1, 0xce, 0xed, 0xef, 0xf0, 0xf1};

typedef struct ModMove {
  int32 kind, a, b, c;
} ModMove;

static struct {
  int32 count;
  ModMove moves[kMostMoves];
  int32 waiting;
} g_wishes;

static SESSION_MARK struct {
  int32 count;
  ModMove moves[kMostMoves];
} g_later = {0};

// The list the host writes: how many, then four numbers for each. After them the core says how many wait,
// so the host knows when no more fit. 0 while no mod asked for a place.
EMSCRIPTEN_KEEPALIVE
void *WasmGetModMoves(void) {
  return WasmGetModRam() ? &g_wishes : NULL;
}

static bool StandsAlone(int type) {
  if (type < 0 || type >= kSpriteTypes) return false;
  for (int i = 0; i < countof(kBoundToTheirScene); i++)
    if (kBoundToTheirScene[i] == type) return false;
  return true;
}

static void Spawn(const ModMove *move) {
  if (!StandsAlone(move->a)) return;
  SpriteSpawnInfo info;
  int j = Sprite_SpawnDynamically(0, (uint8)move->a, &info);
  if (j < 0) return;
  Sprite_SetX(j, (uint16)move->b);
  Sprite_SetY(j, (uint16)move->c);
  sprite_floor[j] = link_is_on_lower_level;
}

static void OpenDoor(int door) {
  if (player_is_indoors && door >= 0 && door < kDoors && dung_door_tilemap_address[door] != 0 && SharedDraw_KnowsDoor(door))
    SharedDraw_OpenDoor(door);
}

static void Do(const ModMove *move) {
  if (!Receipt_PlayerIsFree()) return;
  switch (move->kind) {
    case kMove_Give: Receipt_GiveNow(move->a); break;
    case kMove_Say:
      if (Mods_LineExists(move->a) || (move->a >= 0 && DialogueLineExists(move->a))) Sprite_ShowMessageUnconditional((uint16)move->a);
      break;
    case kMove_Spawn: Spawn(move); break;
    case kMove_OpenDoor: OpenDoor(move->a); break;
    case kMove_Enter: Mods_Enter(move->a); break;
    case kMove_Item: ModItems_Give(move->a); break;
    case kMove_Person: ModPeople_Place(move->a, move->b, move->c); break;
  }
}

static void Later(const ModMove *move) {
  if (g_later.count >= kMostMoves) return;
  g_later.moves[g_later.count] = *move;
  g_later.moves[g_later.count++].kind &= ~kMove_Waits;
}

static void RunLater(void) {
  if (g_later.count == 0 || !Receipt_PlayerIsFree()) return;
  ModMove first = g_later.moves[0];
  memmove(g_later.moves, g_later.moves + 1, (size_t)--g_later.count * sizeof(ModMove));
  Do(&first);
}

void Mods_RunMoves(void) {
  int count = g_wishes.count < kMostMoves ? g_wishes.count : kMostMoves;
  g_wishes.count = 0;
  for (int i = 0; i < count; i++) {
    if (g_wishes.moves[i].kind & kMove_Waits) Later(&g_wishes.moves[i]);
    else Do(&g_wishes.moves[i]);
  }
  RunLater();
  g_wishes.waiting = g_later.count;
}
