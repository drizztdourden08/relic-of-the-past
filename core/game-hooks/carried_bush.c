/* @layer core-game-hooks @kind native */
#include "game_hooks_internal.h"
#include "carried_bush.h"
#include "corrected_tiles.h"

enum {
  kSprites = 16,
  kLifted = 0xec,
  kInHands = 10,
  kLiftEnds = 3,
  kBushArt = 2,
  kBushArtDark = 4,
  kFirstTile = 0x46,
  kTilesARow = 16,
  kTicksAStep = 7,
  kTicksAShake = 4,
  kFarAway = 99,
  kRight = 1,
  kLeft = 2,
  kDown = 4,
  kUp = 8,
};

static uint16 *s_tiles[kBush_Quarters];
static uint16 s_own[kBush_Quarters][kCorrected_TileWords];
static bool s_is_laid;

static int FindBush(void) {
  for (int k = 0; k < kSprites; k++)
    if (sprite_state[k] != 0 && sprite_type[k] == kLifted && (sprite_C[k] == kBushArt || sprite_C[k] == kBushArtDark)) return k;
  return -1;
}

static int Behind(int direction) {
  return (direction & kLeft) >> 1 | (direction & kRight) << 1 | (direction & kUp) >> 1 | (direction & kDown) << 1;
}

static int FlightWay(int k) {
  const int across = (int8)sprite_x_vel[k], down = (int8)sprite_y_vel[k];
  if (abs(across) >= abs(down)) return across < 0 ? kLeft : kRight;
  return down < 0 ? kUp : kDown;
}

// The air pushes the leaves against the way the bush goes. On foot they fall back into place between two steps.
static int PoseOf(int k) {
  if (sprite_state[k] != kInHands) return BushTouchPose(Behind(FlightWay(k)), frame_counter / kTicksAShake);
  if (sprite_unk3[k] < kLiftEnds) return BushTouchPose(kDown, frame_counter / kTicksAShake);
  const int direction = joypad1H_last & 15, step = frame_counter / kTicksAStep;
  if (direction == 0) return BushPose(0, 0, kFarAway, kFarAway, 0, frame_counter);
  return step & 1 ? kBush_Still : BushTouchPose(Behind(direction), step >> 1);
}

void CarriedBush_Begin(Ppu *ppu) {
  const int k = WasmEnvironmentSpriteParts() & 16 ? FindBush() : -1, pose = k < 0 ? kBush_Still : PoseOf(k);
  if (pose == kBush_Still) return;
  uint16 *pictures = &ppu->vram[ppu->objTileAdr1];
  const BushArt art = {pictures, {kFirstTile, kFirstTile + 1, kFirstTile + kTilesARow, kFirstTile + kTilesARow + 1}};
  uint8 pixels[kBush_Quarters][kCorrected_Pixels];
  for (int i = 0; i < kBush_Quarters; i++) BushPixels(&art, i, pose, pixels[i]);
  for (int i = 0; i < kBush_Quarters; i++) {
    s_tiles[i] = &pictures[art.words[i] * kCorrected_TileWords];
    memcpy(s_own[i], s_tiles[i], sizeof(s_own[i]));
    CorrectedTiles_Write(s_tiles[i], pixels[i]);
  }
  s_is_laid = true;
}

void CarriedBush_End(void) {
  for (int i = 0; s_is_laid && i < kBush_Quarters; i++) memcpy(s_tiles[i], s_own[i], sizeof(s_own[i]));
  s_is_laid = false;
}
