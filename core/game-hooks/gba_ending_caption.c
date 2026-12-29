/* @layer core-game-hooks @kind native */
#include "gba_ending_internal.h"

/**
 * The caption over each scene of the cartridge's ending.
 *
 * The cartridge keeps one tile list a scene (pointer table 0x08197DA0) in the engine's own stripe
 * layout and hands it to the tilemap upload while the scene loads. The record holds each list with
 * its tiles already as this engine's numbers. The cartridge shows its text layer scrolled by 8 and
 * 51 pixels on a screen of 240 by 160, which sits in the middle of this one. Two rows up and three
 * pixels of scroll put every caption where the cartridge shows it over the place.
 */

enum {
  kClearBytes = 6,
  kStripeHeader = 4,
  kShift = -2 * 32,
  kScroll = 3,
  kLengthMask = 0x3fff,
  kRepeat = 0x4000,
};

void GbaEnding_ShowCaption(int scene) {
  const uint8 *src = GbaEnding_Block(scene, kEw_CaptionOffset);
  int length = GbaEnding_Word(scene, kEw_CaptionLength);
  uint8 *dst = (uint8 *)vram_upload_data;
  memcpy(dst, src, length);
  for (int at = kClearBytes; at + kStripeHeader <= length;) {
    uint16 position = (dst[at] << 8 | dst[at + 1]) + kShift;
    uint16 size = dst[at + 2] << 8 | dst[at + 3];
    dst[at] = position >> 8;
    dst[at + 1] = position;
    at += kStripeHeader + (size & kRepeat ? 2 : (size & kLengthMask) + 1);
  }
  BG3HOFS_copy2 = 0;
  BG3VOFS_copy2 = kScroll;
  dst[length] = 0xff;
  vram_upload_offset = length;
  nmi_load_bg_from_vram = 1;
}
