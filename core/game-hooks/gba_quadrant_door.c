/* @layer core-game-hooks @kind native */
/**
 * A door between two parts of one palace room.
 *
 * The base game puts such a door on the middle line of the room. Its scroll lasts 60 frames,
 * and from frame 52 on it carries Link four pixels a frame over that line, so the landing only
 * has to set the low byte of his position. In this dungeon the door can sit off the middle line
 * (room 0xFC: y 296), the camera starts closer to its target and the scroll ends before frame
 * 52. Link then kept his old half, landed 256 pixels away from the door and fell into the pit
 * there.
 *
 * After the landing has set the low byte, this puts Link in the half the scroll went to.
 */
#include "gba_alttp_internal.h"

#include "src/variables.h"

enum { kHalfBit = 0x100,
       kMovesAlongX = 2 };

void GbaAlttp_LandInScrolledHalf(void) {
  if (!GbaAlttp_IsBakedRoomActive())
    return;
  if (overworld_screen_transition & kMovesAlongX)
    link_x_coord = (link_x_coord & ~kHalfBit) | (link_quadrant_x ? kHalfBit : 0);
  else
    link_y_coord = (link_y_coord & ~kHalfBit) | (link_quadrant_y ? kHalfBit : 0);
}
