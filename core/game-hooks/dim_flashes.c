/* @layer core-game-hooks @kind native */
// Slows a hard jump of the whole picture down to a soft glow while Dim flashes is on (dim_flashes.h).
#include "game_hooks_internal.h"
#include "dim_flashes.h"
#include "dim_flashes_veil.h"
#include "handheld/lighter_colors.h"

enum {
  kChannels = 3,
  kChannelMask = 31,
  kJumpLevels = 3,        // a channel that moves this far in one frame has jumped, out of 31
  kJumpColors = 24,       // so many colours at once are the whole picture, a single figure has 15
  kLeapLevels = 8,        // a few colours of the ground that leap this far can fill a sky or a floor
  kLeapColors = 3,
  kGroundFirst = 32,
  kGroundEnd = 128,
  kFramesPerLevel = 8,    // the picture moves one level in this many frames
  kPatience = 32,         // a change that lasts this long is no flash, and arrives twice as fast
  kQuietFrames = 12,      // no new jump for so long, and the picture may arrive
  kHalfHoldFrames = 30,   // a brighter mix with the layer behind waits this long before it shows
  kNewSceneFrames = 40,   // a scene loads its own colours within this time, and they show at once
};

typedef struct DimState {
  uint16 wanted[kDimColors], next[kDimColors], shown[kDimColors], real[kDimColors];
  bool held[kDimColors];
  uint8 wanted_added[kChannels], shown_added[kChannels], real_added[kChannels];
  bool shown_half, real_half;
  int since_jump, since_scene, half_wait, tick;
  uint32 scene;
  uint8 frame;
  bool is_ready, is_calming, is_drawn, leaves_veil;
} DimState;

static DimState s_dim;

static int Away(int from, int to) { return from < to ? to - from : from - to; }

static int Jump(uint16 from, uint16 to) {
  int most = 0;
  for (int shift = 0; shift < 15; shift += 5) {
    const int away = Away((from >> shift) & kChannelMask, (to >> shift) & kChannelMask);
    if (away > most) most = away;
  }
  return most;
}

static int OneLevel(int from, int to) { return from + (from < to) - (from > to); }

static uint16 Nearer(uint16 from, uint16 to) {
  uint16 color = 0;
  for (int shift = 0; shift < 15; shift += 5)
    color |= OneLevel((from >> shift) & kChannelMask, (to >> shift) & kChannelMask) << shift;
  return color;
}

static uint8 *AddedOf(Ppu *ppu, int channel) {
  return channel == 0 ? &ppu->fixedColorR : channel == 1 ? &ppu->fixedColorG
                                                         : &ppu->fixedColorB;
}

static void TakeColors(Ppu *ppu) {
  memcpy(s_dim.wanted, s_dim.next, sizeof(s_dim.wanted));
  memcpy(s_dim.shown, s_dim.next, sizeof(s_dim.shown));
  memset(s_dim.held, 0, sizeof(s_dim.held));
  for (int i = 0; i < kChannels; i++) s_dim.wanted_added[i] = s_dim.shown_added[i] = *AddedOf(ppu, i);
  s_dim.is_calming = false;
}

static void StartScene(Ppu *ppu) {
  DimVeil_Reset();
  memcpy(s_dim.next, ppu->cgram, sizeof(s_dim.next));
  TakeColors(ppu);
  s_dim.shown_half = ppu->halfColor;
  s_dim.half_wait = 0;
  s_dim.leaves_veil = false;
}

// The rain mixes half and half with the ground; its lightning drops the half for a moment.
static void HoldHalf(const Ppu *ppu) {
  const bool turns_brighter = s_dim.shown_half && !ppu->halfColor;
  s_dim.half_wait = turns_brighter ? s_dim.half_wait + 1 : 0;
  if (!turns_brighter || s_dim.half_wait > kHalfHoldFrames) s_dim.shown_half = ppu->halfColor;
}

// Marks the colours that jumped, when they are many or leap far enough to be seen as a flash.
static bool FindJump(Ppu *ppu) {
  int jumps = 0, leaps = 0;
  bool added = false;
  for (int i = 0; i < kDimColors; i++) {
    const int levels = Jump(s_dim.wanted[i], s_dim.next[i]);
    jumps += levels >= kJumpLevels;
    leaps += levels >= kLeapLevels && i >= kGroundFirst && i < kGroundEnd;
  }
  const bool has_jumped = jumps >= kJumpColors || leaps >= kLeapColors;
  for (int i = 0; i < kDimColors && has_jumped; i++)
    s_dim.held[i] |= Jump(s_dim.wanted[i], s_dim.next[i]) >= kJumpLevels;
  memcpy(s_dim.wanted, s_dim.next, sizeof(s_dim.wanted));
  for (int i = 0; i < kChannels; i++) {
    added |= Away(s_dim.wanted_added[i], *AddedOf(ppu, i)) >= kJumpLevels;
    s_dim.wanted_added[i] = *AddedOf(ppu, i);
  }
  return added || has_jumped;
}

static bool Approach(void) {
  const int pace = s_dim.since_jump > kPatience ? kFramesPerLevel / 2 : kFramesPerLevel;
  const bool moves = s_dim.tick % pace == 0;
  bool arrived = true;
  for (int i = 0; i < kDimColors; i++) {
    if (!s_dim.held[i]) s_dim.shown[i] = s_dim.wanted[i];
    else if (moves) s_dim.shown[i] = Nearer(s_dim.shown[i], s_dim.wanted[i]);
    arrived &= s_dim.shown[i] == s_dim.wanted[i];
  }
  for (int i = 0; i < kChannels; i++) {
    if (moves) s_dim.shown_added[i] = OneLevel(s_dim.shown_added[i], s_dim.wanted_added[i]);
    arrived &= s_dim.shown_added[i] == s_dim.wanted_added[i];
  }
  return arrived;
}

// The game is on its way to another place: a loader runs, or a step of the play module that scrolls or warps.
static bool IsLoading(void) {
  switch (main_module_index) {
    case 0x05:
    case 0x06:
    case 0x08:
    case 0x0a:
    case 0x0f:
    case 0x10:
    case 0x11: return true;
    case 0x07:
    case 0x09:
    case 0x0b: return submodule_index != 0;
    default: return false;
  }
}

// The colours of a new place are no flash. They belong to what is drawn from now on, and show at once.
static bool IsNewScene(void) {
  const uint32 scene = player_is_indoors << 16 | (player_is_indoors ? dungeon_room_index : overworld_screen_index);
  s_dim.since_scene = scene == s_dim.scene && !IsLoading() ? s_dim.since_scene + 1 : 0;
  s_dim.scene = scene;
  return s_dim.since_scene < kNewSceneFrames;
}

static void Calm(Ppu *ppu) {
  s_dim.tick++;
  s_dim.since_jump++;
  // A warp loads its place behind the veil, so what comes after a veil is slowed like any other jump.
  const bool is_veiled = DimVeil_Of(ppu->cgram, s_dim.next);
  const bool is_new = IsNewScene() && !is_veiled && !s_dim.leaves_veil;
  if (FindJump(ppu) && !is_new) {
    s_dim.is_calming = true;
    s_dim.since_jump = 0;
  }
  s_dim.leaves_veil = is_veiled || (s_dim.leaves_veil && s_dim.is_calming);
  HoldHalf(ppu);
  if (is_new || !s_dim.is_calming || (Approach() && s_dim.since_jump > kQuietFrames)) TakeColors(ppu);
}

static void LendCalmColors(Ppu *ppu) {
  s_dim.is_drawn = false;
  if (!(enhanced_features0 & kFeatures0_DimFlashes)) {
    s_dim.is_ready = false;
    return;
  }
  if (!s_dim.is_ready || ppu->forcedBlank || ppu->brightness == 0) StartScene(ppu);
  else if (s_dim.frame != frame_counter) Calm(ppu);  // a frame can be drawn more than once
  s_dim.frame = frame_counter;
  s_dim.is_ready = s_dim.is_drawn = true;
  memcpy(s_dim.real, ppu->cgram, sizeof(s_dim.real));
  memcpy(ppu->cgram, s_dim.shown, sizeof(s_dim.shown));
  for (int i = 0; i < kChannels; i++) {
    s_dim.real_added[i] = *AddedOf(ppu, i);
    *AddedOf(ppu, i) = s_dim.shown_added[i];
  }
  s_dim.real_half = ppu->halfColor;
  ppu->halfColor = s_dim.shown_half;
}

void GameHook_DimFlashesBegin(Ppu *ppu) {
  LendCalmColors(ppu);
  LighterColors_Begin(ppu);
}

void GameHook_DimFlashesEnd(Ppu *ppu) {
  LighterColors_End(ppu);
  if (!s_dim.is_drawn) return;
  memcpy(ppu->cgram, s_dim.real, sizeof(s_dim.real));
  for (int i = 0; i < kChannels; i++) *AddedOf(ppu, i) = s_dim.real_added[i];
  ppu->halfColor = s_dim.real_half;
}

const uint16 *DimFlashes_ShownColors(const Ppu *ppu) {
  return LighterColors_Shown(s_dim.is_ready ? s_dim.shown : ppu->cgram);
}
