/* @layer core-game-hooks @kind native */
#include "gba_dark_link_internal.h"

/**
 * The four swords before the fight: the cartridge's routine at 0x08124C28, run by the one at
 * 0x08124E1C.
 *
 * The player stops. The swords leave the player for the four corners (table 0x081804D0, drawn
 * 0x10 higher) at half a pixel a frame, wait there for the times of the table at 0x081804E0 and
 * rise out of the room one by one in their last 0x40 frames. Then the first of the four comes
 * down.
 *
 * A sword's place is worked out from the scene's frame count and the player's place, which does
 * not change while the player stands still, so nothing is kept per sword.
 */
enum {
  kSwords = 4,
  kGroundZ = -1,
  kTopZ = -128,
  kRiseFrames = 0x40,
  kRiseGravity = 32,
  kCornerLift = 0x10,
  kFramesPerPixel = 2,
  kSound_Rise = 0x4e,
};

static DlPoint Corner(int k, int sword) {
  int entry = kDlTab_SwordCorners + sword * 4;
  DlPoint at = { GbaDarkLink_RoomX(k, GbaDarkLink_Word(entry)),
                 GbaDarkLink_RoomY(k, GbaDarkLink_Word(entry + 2)) - kCornerLift };
  return at;
}

static int CornerWait(int sword) {
  return GbaDarkLink_Byte(kDlTab_SwordWaits + sword * 2);
}

// All four wait for the one with the longest way.
static int FlightFrames(int k) {
  int frames = 0;
  for (int i = 0; i < kSwords; i++) {
    int own = GbaDarkLink_LongerSide(GbaDarkLink_PlayerPoint(), Corner(k, i)) * kFramesPerPixel;
    if (own > frames)
      frames = own;
  }
  return frames;
}

bool GbaDarkLink_IntroSword(int k, int sword, DlPoint *at, int *z) {
  int waited = GbaDarkLink_SceneFrames(k) - FlightFrames(k);
  int rising = waited - (CornerWait(sword) - kRiseFrames);
  *at = GbaDarkLink_FlyPoint(GbaDarkLink_PlayerPoint(), Corner(k, sword), GbaDarkLink_SceneFrames(k) / kFramesPerPixel);
  *z = rising > 0 ? kGroundZ - rising * (rising + 1) / kRiseGravity : kGroundZ;
  return waited < CornerWait(sword) && *z > kTopZ;
}

bool GbaDarkLink_IntroScene(int k) {
  if (dl_c(k) == 0) {
    dl_c(k) = 1;
    dl_a(k) = dl_b(k) = 0;
    flag_is_link_immobilized = 1;
  }
  int waited = GbaDarkLink_SceneFrames(k) - FlightFrames(k);
  for (int i = 0; i < kSwords; i++) {
    if (waited == CornerWait(i) - kRiseFrames - 1)
      GbaAlttp_SpriteSound(k, kSound_Rise);
  }
  if (waited < CornerWait(kSwords - 1)) {
    GbaDarkLink_CountSceneFrame(k);
    return false;
  }
  dl_c(k) = 0;
  flag_is_link_immobilized = 0;
  GbaDarkLink_HideSwordColours();
  return true;
}
