/* @layer core-game-hooks @kind native */
// The sprites, pictures and colours of a room with a guest boss.
//
// Several bosses find their parts by slot number, so the boss comes first in the list and what else
// lives in the room follows. The usual boss is left out. The guest keeps the tile it has at home,
// counted from the corner of the square it fights in.
#include "game_hooks_internal.h"
#include "src/assets.h"
#include "src/dungeon.h"
#include "src/load_gfx.h"
#include "src/sprite.h"
#include "boss_arenas.h"

enum { kEntry = 3,
       kListEnd = 0xff,
       kMostBytes = 1 + 16 * kEntry + 1,
       kTile = 0x1f,
       kFirstOverlordX = 0xe0,
       kDropType = 0xe4,
       kFairy = 0xe3,
       kTypesOfBoss = 3,
       kSheetsByte = 3,
       kPaletteByte = 1,
       kLayerEffectByte = 4,
       kSquare = 256,
       kEdge = 24,
       kQuarterTiles = 16,
       kLinkMiddleX = 8,
       kLinkMiddleY = 16,
       kFirstSheetRow = 0x40 };

static uint8 g_list[kMostBytes];

static bool IsOverlord(const uint8 *entry) {
  return entry[1] >= kFirstOverlordX && entry[2] != kDropType;
}

static bool BelongsTo(const BossHome *home, const uint8 *entry) {
  if (IsOverlord(entry)) return entry[2] == home->overlord;
  for (int i = 0; i < kTypesOfBoss; i++)
    if (home->types[i] != 0 && entry[2] == home->types[i]) return true;
  return false;
}

static uint8 Moved(uint8 value, uint8 from, uint8 to) {
  return (value & ~kTile) | (((value & kTile) - from + to) & kTile);
}

static int Add(int at, const uint8 *entry) {
  if (at + kEntry >= kMostBytes) return at;
  memcpy(&g_list[at], entry, kEntry);
  return at + kEntry;
}

static int AddGuest(int at, const BossHome *home, const BossArena *arena) {
  const uint8 *src = kDungeonSprites + kDungeonSpriteOffs[home->room] + 1;
  for (; *src != kListEnd; src += kEntry) {
    if (!BelongsTo(home, src)) continue;
    uint8 entry[kEntry] = {Moved(src[0], home->corner_y, arena->corner_y), Moved(src[1], home->corner_x, arena->corner_x), src[2]};
    at = Add(at, entry);
  }
  return at;
}

static bool FillsTheRoom(BossKind boss) {
  return boss == kBoss_Arrghus || boss == kBoss_Kholdstare || boss == kBoss_Vitreous || boss == kBoss_Trinexx;
}

const uint8 *GameHook_ArenaSprites(uint16 room, const uint8 *vendored) {
  BossKind guest = BossArena_GuestIn(room);
  if (guest == kBoss_None) return vendored;
  const BossArena *arena = BossArena_Of(room);
  const BossHome *usual = BossArena_HomeOf((BossKind)arena->usual);
  // A mark from the room before ("drops a key") stays on a slot until a list fills it. Vitreous and Arrghus
  // fill slots by themselves, so without this one of their parts would drop that key.
  memset(sprite_die_action, 0, 16);
  g_list[0] = vendored[0];
  int at = AddGuest(1, BossArena_HomeOf(guest), arena);
  // Of the room's other sprites only the fairies stay: their picture is there with any set of sheets. The
  // four bosses that fill the 16 places by themselves do without them, so a part always finds a place.
  for (const uint8 *src = vendored + 1; *src != kListEnd && !FillsTheRoom(guest); src += kEntry)
    if (!BelongsTo(usual, src) && src[2] == kFairy) at = Add(at, src);
  g_list[at] = kListEnd;
  return g_list;
}

void GameHook_ArenaHeader(void) {
  BossKind guest = BossArena_GuestIn(dungeon_room_index);
  if (guest == kBoss_None) return;
  uint16 home = BossArena_HomeOf(guest)->room;
  const uint8 *header = kDungeonRoomHeaders + kDungeonRoomHeadersOffs[home];
  const DungPalInfo *colours = GetDungPalInfo(header[kPaletteByte]);
  sprite_graphics_index = header[kSheetsByte] + kFirstSheetRow;
  // The ice and the body need the layers and the moving layer of their own room.
  if (guest == kBoss_Kholdstare || guest == kBoss_Trinexx) {
    dung_hdr_bg2_properties = header[0] >> 5;
    dung_hdr_collision_2 = header[kLayerEffectByte];
  }
  palette_sp0l = colours->pal1;
  palette_sp5l = colours->pal2;
  palette_sp6l = colours->pal3;
}

static uint16 Held(uint16 at, int from) {
  int in = (at & 0x1ff) - from;
  // A distance of more than half a room is a wrap past the room's edge, so it is the near side.
  if (in > 0x180) in -= 0x200;
  int held = in < kEdge ? kEdge : in > kSquare - kEdge ? kSquare - kEdge
                                                       : in;
  return at - in + held;
}

static bool IsPartOf(BossKind boss, uint8 type) {
  const BossHome *home = BossArena_HomeOf(boss);
  for (int i = 0; i < kTypesOfBoss; i++)
    if (home->types[i] != 0 && type == home->types[i]) return true;
  return false;
}

// The two round rooms are one open floor, so there is no half beside the fight.
static bool LinkIsBeside(const BossArena *arena) {
  if (arena->corner_x % kQuarterTiles != 0) return false;
  int x = ((link_x_coord + kLinkMiddleX) & 0x1ff) / kSquare, y = ((link_y_coord + kLinkMiddleY) & 0x1ff) / kSquare;
  return x != arena->corner_x / kQuarterTiles || y != arena->corner_y / kQuarterTiles;
}

// Some boss rooms share their number with a room Link walks through first. Blind follows the half Link is
// in and Kholdstare drops his ice wherever Link is, so a guest rests until Link stands in its square.
bool GameHook_GuestRests(int k) {
  if (sprite_state[k] == 0 || !GameHook_GuestIsHere()) return false;
  const BossArena *arena = BossArena_Of(dungeon_room_index);
  BossKind guest = BossArena_GuestIn(dungeon_room_index);
  if (!IsPartOf(guest, sprite_type[k])) return false;
  if (LinkIsBeside(arena)) return true;
  if (guest == kBoss_Mothula && sprite_state[k] == 9) {
    Sprite_SetX(k, Held(Sprite_GetX(k), arena->corner_x * 16));
    Sprite_SetY(k, Held(Sprite_GetY(k), arena->corner_y * 16));
  }
  return false;
}
