/* @layer core-game-hooks @kind native */
// Link and the ball: the sword sends it on, the shield and a slow ball only bump, and a fast one
// that comes at him anywhere else hits him. A fast one that rolls away does nothing.
#include "grove_internal.h"

enum {
  kBallBox = 16,         // the ball's box against the sword, a little larger than its picture
  kBodyReach = 12,       // how near the ball's middle comes to his before it touches him
  kCoolFrames = 14,
  kSwingFrames = 8,
  kSwingFront = 350,
  kSwingReach = 24,
  kHurtsFrom = 300,      // a slower ball only bumps into him, in 1/256 px a frame
  kLookPart = 9,         // of 16: how much of the new way is where he looks, the rest is the ball's side
  kSidePart = 7,
  kLean = 640,           // what a held second direction adds to where he looks
  kAimHelp = 940,        // a dark tree this near the new way (of kGrove_One, about 23 degrees) pulls it
  kFrontal = 700,        // the shield covers this much of his front
  kSpeedPerHit = 9,
  kMostRally = 24,
  kStrike = 30,          // the extra speed of a fresh hit
  kSwordAtSmiths = 0xff,
  kUp = 8,               // the pad's bits
  kDown = 4,
  kLeft = 2,
  kRight = 1,
};

static const int8 kLookX[4] = {0, 0, -1, 1}, kLookY[4] = {-1, 1, 0, 0};

static int Dot(int ax, int ay, int bx, int by) { return (ax * bx + ay * by) / kGrove_One; }

// Whether Link's blade, or whatever he swings, covers the ball now.
static bool BladeTouches(const GroveBall *b) {
  SpriteHitBox hb;
  Player_SetupActionHitBox(&hb);
  if (hb.r8_xhi == 0x80 || (button_b_frames == 0 && !link_is_running && !(link_item_in_hand & 10))) return false;
  int bx = (hb.r0_xlo | hb.r8_xhi << 8) - kGrove_OriginX, by = (hb.r1_ylo | hb.r9_yhi << 8) - kGrove_OriginY;
  int x = (b->x >> 8) - kBallBox / 2, y = (b->y >> 8) - b->z / 2 - kBallBox / 2;
  return x < bx + hb.r2 && bx < x + kBallBox && y < by + hb.r3 && by < y + kBallBox;
}

// The blade needs a few frames to come round. A ball right before him counts as hit from the first one.
static bool InSwing(int distance2, int front) {
  return button_b_frames >= 1 && button_b_frames <= kSwingFrames && front >= kSwingFront && distance2 < kSwingReach * kSwingReach;
}

// Turns the way toward the tree still dark that lies closest to it, halfway there.
static void HelpAim(GroveBall *b) {
  int best = kAimHelp;
  int16 best_x = 0, best_y = 0;
  for (int i = 0; i < kGrove_Trees; i++) {
    if (b->lit & (1 << i)) continue;
    int16 tx, ty;
    Grove_Unit(kGroveTree[i].x - (b->x >> 8), kGroveTree[i].y - (b->y >> 8), &tx, &ty);
    int near = Dot(tx, ty, b->dir_x, b->dir_y);
    if (near <= best) continue;
    best = near;
    best_x = tx;
    best_y = ty;
  }
  if (best > kAimHelp) Grove_Unit(b->dir_x + best_x, b->dir_y + best_y, &b->dir_x, &b->dir_y);
}

// The ball goes where Link looks, leaning to a held second direction and to the side it was hit on.
static void Strike(GroveBall *b, int side_x, int side_y) {
  int look = (link_direction_facing >> 1) & 3, x = kLookX[look] * kGrove_One, y = kLookY[look] * kGrove_One;
  int held_x = ((joypad1H_last & kRight) != 0) - ((joypad1H_last & kLeft) != 0);
  int held_y = ((joypad1H_last & kDown) != 0) - ((joypad1H_last & kUp) != 0);
  if (x == 0) x = held_x * kLean;
  if (y == 0) y = held_y * kLean;
  int16 look_x, look_y;
  Grove_Unit(x, y, &look_x, &look_y);
  Grove_Unit(look_x * kLookPart + side_x * kSidePart, look_y * kLookPart + side_y * kSidePart, &b->dir_x, &b->dir_y);
  HelpAim(b);
  if (b->rally < kMostRally) b->rally++;
  b->speed = (int16)(GroveBall_Speed() + kStrike);
  b->z_vel = 8;
  g_grove->pot++;
  sound_effect_2 = 0x32;
}

int GroveBall_SpeedOfRally(void) { return g_grove->ball.rally * kSpeedPerHit; }

// Without a sword he plays with his feet: a ball that comes to his front, or a slow one, is kicked.
static bool NoSword(void) { return link_sword_type == 0 || link_sword_type == kSwordAtSmiths; }

// Runs the meeting of Link and the ball. True when it hit him.
bool GroveBall_HitsLink(void) {
  GroveBall *b = &g_grove->ball;
  int dx = (b->x >> 8) - Grove_LinkX(), dy = (b->y >> 8) - Grove_LinkY();
  int16 side_x, side_y;
  Grove_Unit(dx, dy, &side_x, &side_y);
  int look = (link_direction_facing >> 1) & 3;
  int front = Dot(side_x, side_y, kLookX[look] * kGrove_One, kLookY[look] * kGrove_One);
  if (b->cool) return false;
  if (BladeTouches(b) || InSwing(dx * dx + dy * dy, front)) {
    b->cool = kCoolFrames;
    b->still = 0;
    Strike(b, side_x, side_y);
    return false;
  }
  if (dx * dx + dy * dy >= kBodyReach * kBodyReach) return false;
  bool blocked = link_shield_type && front >= kFrontal && !button_b_frames;
  bool kicks = NoSword() && front >= kFrontal;
  bool leaves = Dot(b->dir_x, b->dir_y, side_x, side_y) > 0;
  if (!blocked && !kicks && b->speed >= kHurtsFrom) return !leaves;
  if (NoSword()) {
    b->cool = kCoolFrames;
    b->still = 0;
    Strike(b, side_x, side_y);
    return false;
  }
  b->dir_x = side_x;
  b->dir_y = side_y;
  b->speed = b->speed * 5 / 8;
  b->cool = kCoolFrames;
  if (blocked) sound_effect_1 = 6;
  else sound_effect_2 = 0x32;
  return false;
}
