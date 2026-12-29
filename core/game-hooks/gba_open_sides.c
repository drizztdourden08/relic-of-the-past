/* @layer core-game-hooks @kind native */
/**
 * Continues a room that is open at its sides into the wide view.
 *
 * Every palace room but one is walled in, and past its walls lies the stipple the cartridge
 * fills its maps with. The room of the bridge runs on to both edges of its map, so its rows go
 * on past them, four cells at a time, which is how often its walls repeat.
 */
#include "gba_alttp_internal.h"

enum {
  kRoomCells = 64,
  kOpenRows = kRoomCells / 2,
  kRepeat = 4,
  kVoidWord = 0x1c15,
  kPriority = 0x2000,
};

/* The ceiling, whether or not it covers the player. */
static bool IsVoid(uint16 word) {
  return (word & ~kPriority) == kVoidWord;
}

/**
 * A room is open at a side when its rows arrive there in their repeat. A walled room can reach the
 * edge of its map as well, with the outer face of its side wall, and a wall is no repeat of what
 * stands before it.
 */
static bool SideIsOpen(const uint16 *room, int column, int inward) {
  int rows = 0;
  for (int y = 0; y < kRoomCells; y++) {
    const uint16 *cell = room + y * kRoomCells + column;
    rows += !IsVoid(cell[0]) && cell[0] == cell[inward * kRepeat];
  }
  return rows >= kOpenRows;
}

void GbaAlttp_ContinueOpenSides(uint16 *world, int width, int room_x, int room_y, const uint16 *room) {
  bool left = SideIsOpen(room, 0, 1), right = SideIsOpen(room, kRoomCells - 1, -1);
  for (int y = 0; (left || right) && y < kRoomCells; y++) {
    const uint16 *cells = room + y * kRoomCells;
    uint16 *row = world + (room_y + y) * width + room_x;
    if (left && !IsVoid(cells[0])) {
      for (int x = 1; x <= room_x; x++)
        row[-x] = cells[-x & (kRepeat - 1)];
    }
    if (right && !IsVoid(cells[kRoomCells - 1])) {
      for (int x = kRoomCells; room_x + x < width; x++)
        row[x] = cells[kRoomCells - kRepeat + (x & (kRepeat - 1))];
    }
  }
}
