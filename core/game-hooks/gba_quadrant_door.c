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
       kMovesAlongX = 2,
       kCellShift = 1,
       kColumnMask = 0x3f,
       kRowShift = 6,
       kHalfCells = 32 };

void GbaAlttp_LandInScrolledHalf(void) {
  if (!GbaAlttp_IsBakedRoomActive())
    return;
  if (overworld_screen_transition & kMovesAlongX)
    link_x_coord = (link_x_coord & ~kHalfBit) | (link_quadrant_x ? kHalfBit : 0);
  else
    link_y_coord = (link_y_coord & ~kHalfBit) | (link_quadrant_y ? kHalfBit : 0);
}

/**
 * The sound of a shutter, or the one already playing for a shutter out of sight.
 *
 * Every arrival in another part of a room shuts the room's shutters, on the cartridge as well
 * (ROM 0x0806D264). In a boss room those are the arena's, so the player heard a door shut in the
 * altar's part, where there is none. A part the camera does not reach from where the player is
 * keeps its shutters' sound to itself.
 */
uint8 GbaAlttp_ShutterSound(int door, uint8 sound) {
  if (!GbaAlttp_IsBakedRoomActive())
    return sound;
  int cell = dung_door_tilemap_address[door] >> kCellShift;
  bool right = (cell & kColumnMask) >= kHalfCells;
  bool lower = (cell >> kRowShift & kColumnMask) >= kHalfCells;
  bool other_side = !quadrant_fullsize_x && right != (link_quadrant_x != 0);
  bool other_storey = !quadrant_fullsize_y && lower != (link_quadrant_y != 0);
  return other_side || other_storey ? sound_effect_2 : sound;
}
