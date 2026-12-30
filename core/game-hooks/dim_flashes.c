/* @layer core-game-hooks @kind native */
// Slows a hard jump of the whole picture down to a soft glow while Dim flashes is on (dim_flashes.h).
#include "game_hooks_internal.h"
#include "dim_flashes.h"

enum {
  kColors = 256,
  kChannelMask = 31,
  kJumpLevels = 4,         // a channel that moves this far in one frame has jumped, out of 31
  kJumpColors = 24,        // so many colours at once are the whole picture, a single figure has 15
  kFramesPerLevel = 4,     // the picture moves one level in this many frames
  kQuietFrames = 12,       // no new jump for so long, and the picture may arrive
  kHalfHoldFrames = 30,    // a brighter mix with the layer behind waits this long before it shows
};

typedef struct DimState {
  uint16 wanted[kColors], shown[kColors], real[kColors];
  bool held[kColors];
  uint8 wanted_added[3], shown_added[3], real_added[3];
  bool shown_half, real_half;
  int since_jump, half_wait, tick;
  uint8 frame;
  bool is_ready, is_calming, is_drawn;
} DimState;

static DimState s_dim;

static int Away(int from, int to) { return from < to ? to - from : from - to; }

static bool HasJumped(uint16 from, uint16 to) {
  for (int shift = 0; shift < 15; shift += 5)
    if (Away((from >> shift) & kChannelMask, (to >> shift) & kChannelMask) >= kJumpLevels) return true;
  return false;
}

static int OneLevel(int from, int to) { return from + (from < to) - (from > to); }

static uint16 Nearer(uint16 from, uint16 to) {
  uint16 color = 0;
  for (int shift = 0; shift < 15; shift += 5)
    color |= OneLevel((from >> shift) & kChannelMask, (to >> shift) & kChannelMask) << shift;
  return color;
}

static uint8 *AddedOf(Ppu *ppu, int channel) {
  return channel == 0 ? &ppu->fixedColorR : channel == 1 ? &ppu->fixedColorG : &ppu->fixedColorB;
}

static void TakeAsIs(Ppu *ppu) {
  memcpy(s_dim.wanted, ppu->cgram, sizeof(s_dim.wanted));
  memcpy(s_dim.shown, ppu->cgram, sizeof(s_dim.shown));
  memset(s_dim.held, 0, sizeof(s_dim.held));
  for (int i = 0; i < 3; i++) s_dim.wanted_added[i] = s_dim.shown_added[i] = *AddedOf(ppu, i);
  s_dim.shown_half = ppu->halfColor;
  s_dim.half_wait = 0;
  s_dim.is_calming = false;
}

// Marks the colours that jumped, once enough of them did it together.
static bool FindJump(Ppu *ppu) {
  int count = 0;
  bool added = false;
  for (int i = 0; i < kColors; i++) count += HasJumped(s_dim.wanted[i], ppu->cgram[i]);
  for (int i = 0; i < 3; i++) added |= Away(s_dim.wanted_added[i], *AddedOf(ppu, i)) >= kJumpLevels;
  for (int i = 0; i < kColors && count >= kJumpColors; i++)
    s_dim.held[i] |= HasJumped(s_dim.wanted[i], ppu->cgram[i]);
  memcpy(s_dim.wanted, ppu->cgram, sizeof(s_dim.wanted));
  for (int i = 0; i < 3; i++) s_dim.wanted_added[i] = *AddedOf(ppu, i);
  return added || count >= kJumpColors;
}

static bool Approach(void) {
  const bool moves = s_dim.tick % kFramesPerLevel == 0;
  bool arrived = true;
  for (int i = 0; i < kColors; i++) {
    if (!s_dim.held[i]) s_dim.shown[i] = s_dim.wanted[i];
    else if (moves) s_dim.shown[i] = Nearer(s_dim.shown[i], s_dim.wanted[i]);
    arrived &= s_dim.shown[i] == s_dim.wanted[i];
  }
  for (int i = 0; i < 3; i++) {
    if (moves) s_dim.shown_added[i] = OneLevel(s_dim.shown_added[i], s_dim.wanted_added[i]);
    arrived &= s_dim.shown_added[i] == s_dim.wanted_added[i];
  }
  return arrived;
}

static void Calm(Ppu *ppu) {
  s_dim.tick++;
  if (FindJump(ppu)) {
    s_dim.is_calming = true;
    s_dim.since_jump = 0;
  }
  const bool turns_brighter = s_dim.shown_half && !ppu->halfColor;
  s_dim.half_wait = turns_brighter ? s_dim.half_wait + 1 : 0;
  if (!turns_brighter || s_dim.half_wait > kHalfHoldFrames) s_dim.shown_half = ppu->halfColor;
  if (!s_dim.is_calming) {
    TakeAsIs(ppu);
    return;
  }
  if (Approach() && ++s_dim.since_jump > kQuietFrames) TakeAsIs(ppu);
}

void GameHook_DimFlashesBegin(Ppu *ppu) {
  s_dim.is_drawn = false;
  if (!(enhanced_features0 & kFeatures0_DimFlashes)) {
    s_dim.is_ready = s_dim.is_calming = false;
    return;
  }
  if (!s_dim.is_ready || ppu->forcedBlank || ppu->brightness == 0) TakeAsIs(ppu);
  else if (s_dim.frame != frame_counter) Calm(ppu);  // a frame can be drawn more than once
  s_dim.frame = frame_counter;
  s_dim.is_ready = s_dim.is_drawn = true;
  memcpy(s_dim.real, ppu->cgram, sizeof(s_dim.real));
  memcpy(ppu->cgram, s_dim.shown, sizeof(s_dim.shown));
  for (int i = 0; i < 3; i++) {
    s_dim.real_added[i] = *AddedOf(ppu, i);
    *AddedOf(ppu, i) = s_dim.shown_added[i];
  }
  s_dim.real_half = ppu->halfColor;
  ppu->halfColor = s_dim.shown_half;
}

void GameHook_DimFlashesEnd(Ppu *ppu) {
  if (!s_dim.is_drawn) return;
  memcpy(ppu->cgram, s_dim.real, sizeof(s_dim.real));
  for (int i = 0; i < 3; i++) *AddedOf(ppu, i) = s_dim.real_added[i];
  ppu->halfColor = s_dim.real_half;
}

const uint16 *DimFlashes_ShownColors(const Ppu *ppu) {
  return s_dim.is_calming ? s_dim.shown : ppu->cgram;
}
