/* @layer core-game-hooks @kind native */
/**
 * What the Shovel turns up outside the Digging Game.
 *
 * Two things of the handheld. Four spots hold ten Rupees each, once a file (ROM 0x0808c6b0 for the spots,
 * 0x080a26d0 for the throw). And any other dig brings up a heart, a small jar or a green Rupee in six of
 * thirty two cases (0x080a28f8, list 0x081690d0). A dig that found the flute gives nothing more, also
 * where a seed has moved it.
 */
#include "ground_finds.h"
#include "handheld.h"
#include "shovel.h"
#include "tool_reach.h"

#include "src/overworld.h"
#include "src/player.h"
#include "src/misc.h"
#include "src/sprite.h"
#include "src/variables.h"

enum {
  kFoundBefore = 4,  // the bit of save_ow_event_info that says so, as on the handheld
  kBuried = 10,
  kLastArea = 0x7f,
  kSprite_Heart = 0xd8,
  kSprite_GreenRupee = 0xd9,
  kSprite_BlueRupee = 0xda,
  kSprite_SmallMagic = 0xdf,
  kChances = 32,
  kThrow = 16,
  kRise = 24,
  kHeartRise = 12,
  kStays = 255,
  kWait = 48,
  kTileMask = 0xf,
  kSideHoleX = 19,
  kSideHoleY = 22,
};

typedef struct BuriedSpot {
  uint8 area, sprite;
  uint16 pos;
} BuriedSpot;

static const BuriedSpot kSpots[] = {
  {0x32, kSprite_BlueRupee, 0xbb6},
  {0x53, kSprite_BlueRupee, 0x80e},
  {0x2a, kSprite_GreenRupee, 0x81e},
  {0x0a, kSprite_GreenRupee, 0xc1e},
};

static const uint8 kFinds[] = {
  kSprite_Heart,
  kSprite_Heart,
  kSprite_Heart,
  kSprite_SmallMagic,
  kSprite_SmallMagic,
  kSprite_GreenRupee,
};

// The hole of the dig that just ended, as the tile code worked it out.
static Point16U Hole(void) {
  uint16 column, y;
  if (Handheld_DigsUpOrDown()) {
    GameHook_ShovelPoint(kItem_Shovel, &column, &y);
    return (Point16U){column * 8, y};
  }
  bool is_left = link_direction_facing == 4;
  return (Point16U){link_x_coord + (is_left ? 0 : kSideHoleX), link_y_coord + kSideHoleY};
}

static uint16 PosOf(Point16U at) {
  return ((at.y - overworld_offset_base_y) & overworld_offset_mask_y) * 8 + (((at.x >> 3) - overworld_offset_base_x) & overworld_offset_mask_x);
}

static bool FindsBuried(Point16U hole) {
  uint16 area = overworld_screen_index;
  if (!Handheld(kHandheld_BuriedTreasure) || area > kLastArea || (save_ow_event_info[area] & kFoundBefore))
    return false;
  for (int i = 0; i < countof(kSpots); i++) {
    if (kSpots[i].area != area || kSpots[i].pos != PosOf(hole)) continue;
    uint16 x = hole.x & ~kTileMask, y = hole.y & ~kTileMask;
    Finds_Spray(&(FindSpray){kSpots[i].sprite, kBuried, x, y, link_direction_facing >> 1});
    save_ow_event_info[area] |= kFoundBefore;
    return true;
  }
  return false;
}

static void FindsSmall(Point16U hole) {
  if (!Handheld(kHandheld_ShovelFinds)) return;
  uint8 roll = GetRandomNumber() & (kChances - 1);
  if (roll >= countof(kFinds)) return;
  SpriteSpawnInfo info;
  int k = Sprite_SpawnDynamically(0, kFinds[roll], &info);
  if (k < 0) return;
  Sprite_SetX(k, hole.x & ~kTileMask);
  Sprite_SetY(k, hole.y & ~kTileMask);
  sprite_x_vel[k] = link_direction_facing == 4 ? -kThrow : kThrow;
  sprite_y_vel[k] = 0;
  sprite_z_vel[k] = kFinds[roll] == kSprite_Heart ? kHeartRise : kRise;
  sprite_stunned[k] = kStays;
  sprite_delay_aux4[k] = kWait;
  sprite_floor[k] = 0;
  GameHook_ShovelThrows(k);
  SpriteSfx_QueueSfx3WithPan(k, 0x30);
}

void GameHook_ShovelFinds(void) {
  if (player_is_indoors || is_archer_or_shovel_game || BYTE(word_7E04B2))
    return;
  Point16U hole = Hole();
  if (!FindsBuried(hole)) FindsSmall(hole);
}
