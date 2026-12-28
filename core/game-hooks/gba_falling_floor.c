/* @layer core-game-hooks @kind native */
/**
 * The falling floor of this dungeon.
 *
 * The cartridge gives overlord 0x10 to a seventh falling floor path where the base game has
 * a spawner (handler table ROM 0x08172978, path pointers 0x08172b1c, lengths 0x08172b14).
 * Its loader starts that overlord with the delay of the first two paths (ROM 0x080cb870),
 * and its routine drops one tile every 16 frames once the overlord is in view
 * (ROM 0x080ccb58). The steps come from the extraction; the step sizes equal the base game's
 * (ROM 0x08172b04).
 */
#include "gba_alttp_internal.h"

#include "src/overlord.h"
#include "src/variables.h"

enum {
  kPalaceCrumbleOverlord = 0x10,
  kCrumbleStartDelay = 160,
  kCrumbleTileFrames = 16,
  kCrumbleDirections = 4,
};

static uint16 OverlordX(int k) {
  return overlord_x_hi[k] << 8 | overlord_x_lo[k];
}

static uint16 OverlordY(int k) {
  return overlord_y_hi[k] << 8 | overlord_y_lo[k];
}

static bool OverlordIsInView(int k) {
  uint16 x = OverlordX(k) - BG2HOFS_copy2;
  uint16 y = OverlordY(k) - BG2VOFS_copy2;
  return ((x | y) & 0xff00) == 0;
}

static void DropTileAndStep(int k) {
  static const int8 kStepX[kCrumbleDirections] = {16, -16, 0, 0};
  static const int8 kStepY[kCrumbleDirections] = {0, 0, 16, -16};
  MemBlk path = GbaAlttpAsset(kGbaAssetCrumblePath);
  overlord_gen2[k] = kCrumbleTileFrames;
  SpawnFallingTile(k);
  uint8 step = overlord_gen1[k]++;
  if (step >= path.size) {
    overlord_type[k] = 0;
    return;
  }
  uint8 direction = path.ptr[step] % kCrumbleDirections;
  Overlord_SetX(k, OverlordX(k) + kStepX[direction]);
  Overlord_SetY(k, OverlordY(k) + kStepY[direction]);
}

bool GbaAlttp_RunFallingFloor(int k) {
  if (overlord_type[k] != kPalaceCrumbleOverlord || !GbaAlttp_IsBakedRoomActive())
    return false;
  bool waiting = overlord_gen3[k] == 0;
  if (waiting && overlord_gen2[k] == 0)
    overlord_gen2[k] = kCrumbleStartDelay;
  if (waiting && OverlordIsInView(k))
    overlord_gen3[k] = 1;
  else if (!waiting && overlord_gen2[k] != 0)
    overlord_gen2[k]--;
  else if (!waiting)
    DropTileAndStep(k);
  return true;
}
