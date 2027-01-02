/* @layer core-game-hooks @kind native */
// The bird leans the way it flies: up the screen, level or down. Before a turn it looks where it is going to turn,
// then its body follows, a step at a time. The player hangs from its feet and swings behind.
//
// It is drawn as the smoke is, as a picture of its own among the sprites. While a sprite pack is on the game's own
// entry is drawn instead, because a pack knows only the game's three wing pictures.
#include "../game_hooks_internal.h"
#include "../other_players.h"
#include "../sprite_replace_table.h"
#include "src/player_oam.h"
#include "src/sprite.h"
#include "bird_picture.h"
#include "fluid_bird_draw.h"
#include "fluid_state.h"

enum { kPlayerCells = 2,
       kAllCells = 7,
       kCellWords = 4,
       kEntryWords = 2,
       kBig = 2,
       kAway = 0xf0,
       kCellReach = 32,
       kMirrored = 0x40,
       kFront = 0x30,
       kShadowBelow = 28,
       kShadowChar = 0x6c,
       kShadowFlags = 0x28,
       kBirdChar = 0xe,
       kBirdFlags = 0x22,
       kPlayerFlags = 0x2e,
       kBirdRow = 1,
       kFlapFrames = 4,
       kFlapBeats = 4,
       kGlideFrames = 26,
       kClimbFrames = 40,
       kLandFrames = 24,
       kSeenFrames = 8,
       kLookAhead = 20,
       kStillPixels = 8,
       kTurnPixels = 16,
       kPoseFrames = 5,
       kLookFrames = 12,
       kFastPixels = 96,
       kGlanceEvery = 150,
       kGlanceFrom = 70,
       kGlanceFrames = 22,
       kFeetColumn = 4,
       kMostSwing = 2 };

static BirdPose s_pose;
static uint8 s_pixels[kBirdPicture_Side * kBirdPicture_Side];
static int s_frames, s_swing, s_looked;
static int s_x, s_y, s_place;
static bool s_drawn;

static void PutCell(OamEnt *oam, int x, int y, uint8 charnum, uint8 flags, uint8 big) {
  const Ppu *ppu = g_zenv.ppu;
  int wide = ppu->extraLeftRight + kCellReach, tall = ppu->extraTopBottom + kCellReach;
  oam->charnum = charnum, oam->flags = flags | kFront;
  bytewise_extended_oam[oam - oam_buf] = big | ((x >> 8) & 1);
  OamSetX(oam, (uint16)x);
  if (x < -wide || x >= 256 + wide || y < -tall || y >= 240 + tall) OamSetYRaw(oam, kAway);
  else OamSetY(oam, (uint16)y);
}

static void PutShadow(OamEnt *oam, int x, int y) {
  PutCell(oam, x, y, kShadowChar, kShadowFlags & ~kFront, 0);
  PutCell(oam + 1, x + 8, y, kShadowChar, (kShadowFlags & ~kFront) | kMirrored, 0);
}

// Up the screen above 0. A slow bird stands level.
static int LeanAlong(const FluidWayEntry *from, const FluidWayEntry *to) {
  const int across = abs(to->ground_x - from->ground_x), up = from->ground_y - to->ground_y, steep = abs(up);
  if (across + steep < kStillPixels || steep * 2 < across) return 0;
  return (steep < across * 2 ? 1 : 2) * (up < 0 ? -1 : 1);
}

static int StepTo(int now, int wish) { return now + (wish > now) - (wish < now); }

static int LookFor(int lean, int next) {
  const int turn = next != lean ? next - lean : abs(lean) == kBirdPicture_MostLean ? lean
                                                                                   : 0;
  if (turn != 0) return turn < 0 ? kBirdLook_Here : kBirdLook_Away;
  const int at = s_frames % kGlanceEvery;
  return at >= kGlanceFrom && at < kGlanceFrom + kGlanceFrames ? kBirdLook_Here : kBirdLook_Side;
}

static void TakePose(void) {
  const FluidWayEntry *now = FluidBird_WayAhead(0), *soon = FluidBird_WayAhead(kSeenFrames);
  const bool rises = s_frames < kClimbFrames, lands = FluidBird_FramesLeft() < kLandFrames;
  const int across = soon->ground_x - now->ground_x, way = abs(across) + abs(soon->ground_y - now->ground_y);
  const int lean = LeanAlong(now, soon), next = LeanAlong(FluidBird_WayAhead(kLookAhead), FluidBird_WayAhead(kLookAhead + kSeenFrames));
  const int first = s_frames == 0 ? FluidBird_WayAhead(kClimbFrames)->ground_x - now->ground_x : across;
  if (abs(first) >= kTurnPixels) s_pose.to_left = first < 0;
  if (s_frames % kPoseFrames == 0) {
    s_pose.lean = (int8)StepTo(s_pose.lean, lands || rises ? IntMax(lean, 1) : lean);
    s_swing = StepTo(s_swing, lands ? -1 : way < kStillPixels ? 0
                                         : way < kFastPixels  ? 1
                                                              : kMostSwing);
  }
  const int look = lands ? kBirdLook_Side : LookFor(lean, next);
  if (look != s_pose.look && s_frames - s_looked >= kLookFrames) s_pose.look = (uint8)look, s_looked = s_frames;
  static const uint8 kBeats[kFlapBeats] = {1, 0, 1, 2};
  const int round = kFlapBeats * kFlapFrames, beat = s_frames % (rises || lands || lean > 0 ? round : round + kGlideFrames);
  s_pose.wings = beat < round ? kBeats[beat / kFlapFrames] : 1;
}

// The map screen has put another picture of the player into his tiles. The game's own drawing code chooses the one he
// has under the bird, for the rabbit too, and draws nothing itself.
static void HoldPlayersPose(void) {
  enum { kHoldsUp = 1,
         kUnseen = 12 };
  const uint8 pose = link_pose_for_item, seen = link_visibility_status;
  link_pose_for_item = kHoldsUp, link_visibility_status = kUnseen;
  LinkOam_Main();
  link_pose_for_item = pose, link_visibility_status = seen;
}

void BirdDraw_Begin(void) {
  s_pose = (BirdPose){.wings = 1, .to_left = s_pose.to_left};
  s_frames = s_swing = s_looked = 0;
  s_drawn = false;
}

void BirdDraw_Frame(void) {
  static const int8 kPlayerY[kPlayerCells] = {12, 20};
  static const uint8 kPlayerChar[kPlayerCells] = {0, 2};
  const FluidWayEntry *at = FluidBird_WayAhead(0);
  TakePose();
  HoldPlayersPose();
  const int side = s_pose.to_left ? -1 : 1, x = at->ground_x - BG2HOFS_copy2 - 8, ground = at->ground_y - BG2VOFS_copy2 - 20;
  const int feet = ground - at->height - BirdPicture_Lift(kFeetColumn, s_pose.lean);
  const uint8 mirror = s_pose.to_left ? kMirrored : 0;
  Oam_AllocateFromRegionA(kAllCells * kCellWords);
  OamEnt *oam = GetOamCurPtr();
  s_x = x, s_y = ground - at->height, s_place = (int)(oam - oam_buf) * kEntryWords;
  s_drawn = !ReplaceTags_GateOpen();
  BYTE(flag_travel_bird) = s_pose.wings == 2 ? 0x40 : 0x20;
  PutCell(oam++, x, s_drawn ? INT16_MAX : s_y, kBirdChar, kBirdFlags | mirror, kBig);
  for (int i = 0; i < kPlayerCells; i++)
    PutCell(oam++, x - side * (9 + s_swing * (i + 1) / 2), feet + kPlayerY[i], kPlayerChar[i], kPlayerFlags | mirror, kBig);
  PutShadow(oam, x, ground + kShadowBelow);
  PutShadow(oam + 2, x - side * 7, ground + kShadowBelow);
  if (s_drawn) BirdPicture_Draw(&s_pose, s_pixels);
  s_frames++;
}

bool BirdDraw_IsShown(void) { return s_drawn && Fluid_IsFlying(); }

void BirdDraw_HandOver(const Ppu *ppu) {
  if (!BirdDraw_IsShown() || ppu->mode == 7) return;
  const PpuZbufType z = (PpuZbufType)((((kFront >> 4) * 4 + 2) << 12) | (6 << 8) | (0x80 + kBirdRow * 16));
  const int16 x = (int16)(s_x - kBirdPicture_Edge), y = (int16)(s_y - kBirdPicture_Edge);
  OtherLine_Picture(s_place, &(OtherPicture){.x = x, .y = y, .side = kBirdPicture_Side, .z = z, .pixels = s_pixels, .colors = &ppu->cgram[0x80 + kBirdRow * 16]});
}
