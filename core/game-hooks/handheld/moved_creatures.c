/* @layer core-game-hooks @kind native */
// Creatures that stand a little elsewhere, from the spawn lists of the cartridge (rooms 0x08228df0,
// areas 0x08227d70). Rows and columns are the lists' own, in 16 px tiles.
#include "handheld.h"
#include "world.h"
#include "src/variables.h"
#include "src/zelda_rtl.h"

enum {
  kEntryBytes = 3,
  kListEnd = 0xff,
  kMaxList = 1 + 40 * kEntryBytes,
};

typedef struct {
  uint16 room;
  uint8 row, column, to_row;
} RoomMove;

typedef struct {
  uint8 area, type, row, column, to_row, to_column;
} AreaMove;

// The crystal switches of a room in Turtle Rock and the knight of the block room in the Ice Palace.
static const RoomMove kRoomMoves[] = {
  {0xb6, 0x04, 0x03, 0x05},
  {0xb6, 0x04, 0x0c, 0x05},
  {0xbe, 0x16, 0x18, 0x17},
};

// The Cucco of the Village of Outcasts and the king of the Zora.
static const AreaMove kAreaMoves[] = {
  {0x58, 0x0b, 0x27, 0x28, 0x33, 0x29},
  {0x81, 0x52, 0x04, 0x3b, 0x05, 0x3b},
};

// The red Rupees in three trees, once Agahnim is beaten.
static const AreaMove kGone[] = {
  {0x18, 0xdb, 0x0a, 0x18, 0, 0},
  {0x2a, 0xdb, 0x14, 0x15, 0, 0},
  {0x2a, 0xdb, 0x18, 0x0f, 0, 0},
};

static bool IsMovedRoom(uint16 room) {
  for (int i = 0; i < countof(kRoomMoves); i++)
    if (kRoomMoves[i].room == room) return true;
  return false;
}

const uint8 *GameHook_MovedRoomSprites(uint16 room, const uint8 *list) {
  static uint8 moved[kMaxList + 1];
  if (!Handheld(kHandheld_MovedCreatures) || !IsMovedRoom(room)) return list;
  int at = 0;
  moved[at++] = *list++;
  for (; *list != kListEnd && at + kEntryBytes <= kMaxList; list += kEntryBytes, at += kEntryBytes) {
    memcpy(&moved[at], list, kEntryBytes);
    for (int i = 0; i < countof(kRoomMoves); i++)
      if (kRoomMoves[i].room == room && kRoomMoves[i].row == list[0] && kRoomMoves[i].column == list[1])
        moved[at] = kRoomMoves[i].to_row;
  }
  moved[at] = kListEnd;
  return moved;
}

static bool IsThis(const AreaMove *move, const uint8 *entry) {
  return move->area == overworld_area_index && move->type == entry[2] && move->row == entry[0] && move->column == entry[1];
}

bool GameHook_MovedCreature(const uint8 *entry, uint8 *x, uint8 *y) {
  if (!Handheld(kHandheld_MovedCreatures)) return false;
  for (int i = 0; i < countof(kGone); i++)
    if (IsThis(&kGone[i], entry)) return true;
  for (int i = 0; i < countof(kAreaMoves); i++) {
    if (!IsThis(&kAreaMoves[i], entry)) continue;
    *y = kAreaMoves[i].to_row;
    *x = kAreaMoves[i].to_column;
  }
  return false;
}
