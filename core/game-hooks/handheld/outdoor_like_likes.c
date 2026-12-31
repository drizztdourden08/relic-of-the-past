/* @layer core-game-hooks @kind native */
#include "outdoor_like_likes.h"

#include "gba_alttp.h"
#include "handheld.h"
#include "src/sprite.h"
#include "src/variables.h"

enum {
  kShieldShopArea = 0x5a,
  kZeldaIsSafe = 2,
  kHostType = 0xaa,
};

/* Their places in steps of 16 pixels, column and row, as in both late lists of the second cartridge. */
static const uint8 kPlaces[][2] = {{0x11, 0x16}, {0x18, 0x15}, {0x14, 0x0d}, {0x0c, 0x08}};

static bool LiveIn(uint8 area) {
  return area == kShieldShopArea && sram_progress_indicator >= kZeldaIsSafe && GbaAlttp_IsAvailable()
      && Handheld(kHandheld_OutdoorLikeLikes) != 0;
}

bool OutdoorLikeLikes_Here(void) {
  return !player_is_indoors && LiveIn(BYTE(overworld_area_index));
}

void GameHook_OutdoorLikeLikesPlace(void) {
  if (!LiveIn(BYTE(overworld_area_index)))
    return;
  for (int i = 0; i < countof(kPlaces); i++) {
    uint8 x = kPlaces[i][0], y = kPlaces[i][1];
    int page = (x >> 4) + ((y >> 4) << 2);
    sprite_where_in_overworld[page << 8 | (y & 0xf) << 4 | (x & 0xf)] = kHostType + 1;
  }
}
