/* @layer core-game-hooks @kind native */
// What the rules of a mod ask the game to do: give an item, open a box of text, put a sprite down, open a
// door, enter a room. The host writes the wishes into this list while a place is asked (mod_hooks.h), and the end of the
// frame carries them out. They are no calls of the host, so the check of a race, which runs the same rules
// again, does each one once.
//
// A wish the game cannot take now, in a cutscene or with a full table of sprites, is dropped. The rules can
// see beforehand whether the player is free.
#include "../game_hooks_internal.h"
#include "../receipt_now.h"
#include "../shared_progress.h"
#include "mod_hooks.h"
#include "mod_lines.h"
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
       kModule_EnterRoom = 6,
       kModule_CloseCurtain = 15 };

// Sprites that work only in the scene they were made for. Put down anywhere else they stop the core or never
// give the frame back, tried one by one in three places.
static const uint8 kBoundToTheirScene[] = {0x03, 0x2d, 0x54, 0xae, 0xaf, 0xb0, 0xb1, 0xce, 0xed, 0xef, 0xf0, 0xf1};

typedef struct ModMove {
  int32 kind, a, b, c;
} ModMove;

static struct {
  int32 count;
  ModMove moves[kMostMoves];
} g_wishes;

// The list the host writes: how many, then four numbers for each. 0 while no mod asked for a place.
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

// The way through a door of the world, as Overworld_Entrance goes it. From outside the player comes back
// out where he stood, from inside where he came in last.
static void Enter(int entrance) {
  if (entrance < 0 || (size_t)entrance >= kEntranceData_rooms_SIZE / sizeof(uint16)) return;
  which_entrance = (uint16)entrance;
  link_auxiliary_state = 0;
  link_incapacitated_timer = 0;
  main_module_index = kModule_CloseCurtain;
  saved_module_for_menu = kModule_EnterRoom;
  submodule_index = 0;
  subsubmodule_index = 0;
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
    case kMove_Enter: Enter(move->a); break;
  }
}

void Mods_RunMoves(void) {
  int count = g_wishes.count < kMostMoves ? g_wishes.count : kMostMoves;
  g_wishes.count = 0;
  for (int i = 0; i < count; i++) Do(&g_wishes.moves[i]);
}
