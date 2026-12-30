/* @layer core-game-hooks @kind native */
#include "game_hooks_internal.h"
#include "moved_entrances.h"

enum {
  kStage_Pendants = 3,
  kStage_Sword = 4,
  kStage_Crystals = 7,
  kPendantMarks = 3,
  kPrizeMarks = 7,
  kFirstMarkSprite = 14,
  kLastMarkSprite = 8,
  kMarkTile_Pendant = 0x60,
  kMarkTile_Crystal = 0x64,
  kMarkFlags_Crystal = 0x34,
  kItem_GreenPendant = 0x37,
  kItem_RedPendant = 0x38,
  kItem_BluePendant = 0x39,
  kItem_FirstCrystal = 0x7b,
  kMarkFlags_Spot = 0x32,
  kSwordArea = 0x80,
  kSwordPulled = 0x40,
  kSwordX = 0x06d,
  kSwordY = 0x070,
};

typedef struct {
  uint8 palace;
  uint16 boss_room;
  uint8 vanilla_item;
} MarkedDungeon;

static const MarkedDungeon kPendantDungeons[kPendantMarks] = {{2, 200, 0x37}, {10, 7, 0x38}, {3, 51, 0x39}};
static const MarkedDungeon kCrystalDungeons[kPrizeMarks] = {
  {6, 90, 0x20}, {8, 41, 0x20}, {12, 164, 0x20}, {11, 172, 0x20}, {7, 144, 0x20}, {9, 222, 0x20}, {5, 6, 0x20}};
static const uint8 kSpotTiles[4] = {0x68, 0x69, 0x78, 0x69};
static const uint8 kMarkOfCrystal[kPrizeMarks] = {0, 6, 1, 3, 5, 4, 2};

static const MarkedDungeon *DungeonOfMark(int mark) {
  if ((enhanced_features3 & kFeatures3_PrizeShuffle) == 0 || mark < 0) return NULL;
  if (savegame_map_icons_indicator == kStage_Pendants && mark < kPendantMarks) return &kPendantDungeons[mark];
  if (savegame_map_icons_indicator == kStage_Crystals && mark < kPrizeMarks) return &kCrystalDungeons[mark];
  return NULL;
}

static uint8 PendantFlags(int item) {
  if (item == kItem_GreenPendant) return 0x38;
  return item == kItem_RedPendant ? 0x32 : 0x34;
}

bool MapMark_IsDone(int mark, bool vanilla_done) {
  const MarkedDungeon *dungeon = DungeonOfMark(mark);
  return dungeon ? GameHook_PalacePrizeTaken(dungeon->palace) : vanilla_done;
}

// The game skips a mark that is done. One whose dungeon stands elsewhere is skipped too until its door is known.
bool GameHook_MapMarkDone(int mark, bool vanilla_done) {
  bool skipped = MapMark_IsUnknown(mark) || MapMark_IsInOtherWorld(mark) || MapMark_IsDone(mark, vanilla_done);
  MapMark_IsNext(skipped ? -1 : mark);
  return skipped;
}

// A shuffled prize is told by the compass of its dungeon. Until then its mark is the plain spot, which says
// nothing about the kind of prize either. Holds for the game's own map and for the one the host draws.
bool MapMark_PrizeIsTold(int mark) {
  const MarkedDungeon *dungeon = DungeonOfMark(mark);
  return dungeon == NULL || (link_compass & kUpperBitmasks[dungeon->palace]) != 0;
}

// Set while the running seed is won at the pedestal. The seed's own code sets it and takes it back.
static bool g_sword_is_goal;

EMSCRIPTEN_KEEPALIVE
void WasmMapSetSwordGoal(int on) {
  g_sword_is_goal = (on != 0);
}

// The sword's place while it is what wins the seed, until it is pulled. The stages that show it anyway
// (pendants, and the sword's own) keep their mark. Gate: kFeatures3_ItemOverrides, so never outside a seed.
bool GameHook_MapSwordGoal(uint16 *x, uint16 *y) {
  int stage = savegame_map_icons_indicator;
  if (!g_sword_is_goal || !(enhanced_features3 & kFeatures3_ItemOverrides)) return false;
  if (stage == kStage_Pendants || stage == kStage_Sword || save_ow_event_info[kSwordArea] & kSwordPulled) return false;
  *x = kSwordX;
  *y = kSwordY;
  return true;
}

bool GameHook_MapMarkIsNumber(int *spr, uint8 *big, uint8 *flags, uint8 *ch, bool vanilla_number) {
  bool is_mark = *spr >= kLastMarkSprite && *spr <= kFirstMarkSprite;
  const MarkedDungeon *dungeon = is_mark ? DungeonOfMark(kFirstMarkSprite - *spr) : NULL;
  if (dungeon && !MapMark_PrizeIsTold(kFirstMarkSprite - *spr)) {
    *big = 0;
    *flags = kMarkFlags_Spot;
    *ch = kSpotTiles[frame_counter >> 3 & 3];
    return false;
  }
  int item = dungeon ? GameHook_NpcGrantForRoom(dungeon->boss_room, dungeon->vanilla_item) : -1;
  if (item < 0) return vanilla_number;
  if (item >= kItem_GreenPendant && item <= kItem_BluePendant) {
    *ch = kMarkTile_Pendant;
    *flags = PendantFlags(item);
    return false;
  }
  *ch = kMarkTile_Crystal;
  *flags = kMarkFlags_Crystal;
  *spr = kFirstMarkSprite - kMarkOfCrystal[item - kItem_FirstCrystal];
  return savegame_map_icons_indicator == kStage_Pendants ? (frame_counter & 0x20) != 0 : vanilla_number;
}
