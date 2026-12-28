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
  kRepeat = 4,
  kVoidWord = 0x1c15,
};

void GbaAlttp_ContinueOpenSides(uint16 *world, int width, int room_x, int room_y, const uint16 *room) {
  for (int y = 0; y < kRoomCells; y++) {
    const uint16 *cells = room + y * kRoomCells;
    uint16 *row = world + (room_y + y) * width + room_x;
    if (cells[0] != kVoidWord) {
      for (int x = 1; x <= room_x; x++)
        row[-x] = cells[-x & (kRepeat - 1)];
    }
    if (cells[kRoomCells - 1] != kVoidWord) {
      for (int x = kRoomCells; room_x + x < width; x++)
        row[x] = cells[kRoomCells - kRepeat + (x & (kRepeat - 1))];
    }
  }
}
