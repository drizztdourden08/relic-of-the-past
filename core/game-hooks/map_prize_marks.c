/* @layer core-game-hooks @kind native */
#include "game_hooks_internal.h"

enum {
  kStage_Pendants = 3,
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
};

typedef struct {
  uint8 palace;
  uint16 boss_room;
  uint8 vanilla_item;
} MarkedDungeon;

static const MarkedDungeon kPendantDungeons[kPendantMarks] = {{2, 200, 0x37}, {10, 7, 0x38}, {3, 51, 0x39}};
static const MarkedDungeon kCrystalDungeons[kPrizeMarks] = {
  {6, 90, 0x20}, {8, 41, 0x20}, {12, 164, 0x20}, {11, 172, 0x20}, {7, 144, 0x20}, {9, 222, 0x20}, {5, 6, 0x20}};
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

bool GameHook_MapMarkDone(int mark, bool vanilla_done) {
  const MarkedDungeon *dungeon = DungeonOfMark(mark);
  return dungeon ? GameHook_PalacePrizeTaken(dungeon->palace) : vanilla_done;
}

// A shuffled prize is told by the map of its dungeon. Asked for a map the host draws; the game's own map
// names every prize.
bool MapMark_PrizeIsTold(int mark) {
  const MarkedDungeon *dungeon = DungeonOfMark(mark);
  return dungeon == NULL || (link_dungeon_map & kUpperBitmasks[dungeon->palace]) != 0;
}

bool GameHook_MapMarkIsNumber(int *spr, uint8 *flags, uint8 *ch, bool vanilla_number) {
  bool is_mark = *spr >= kLastMarkSprite && *spr <= kFirstMarkSprite;
  const MarkedDungeon *dungeon = is_mark ? DungeonOfMark(kFirstMarkSprite - *spr) : NULL;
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
