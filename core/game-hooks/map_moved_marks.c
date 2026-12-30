/* @layer core-game-hooks @kind native */
// The dungeon marks of the world map in a seed whose entrances lead elsewhere (moved_entrances.c).
//
// A mark of the original game says where a dungeon stands. When another door leads to it that would be
// wrong, and the right place would be a secret told too early. So such a mark is not drawn until Link
// has gone through the door, and then it stands at that door.
//
// The game's own map draws the marks of a story stage in one world only. A dungeon that moved to the
// other world has no mark there; the map the host draws shows it on its own side.
#include "game_hooks_internal.h"
#include "moved_entrances.h"
#include "session_marks.h"

enum {
  kStage_Elder = 1,
  kStage_Hut = 2,
  kStage_Pendants = 3,
  kStage_CastleTower = 5,
  kStage_Crystals = 7,
  kStage_LastTower = 8,
  kStage_FirstDark = 6,
  kPendantMarks = 3,
  kCrystalMarks = 7,
  kNoMark = -1,
  kElderDoor = 13,
  kHutDoor = 68,
  kCastleTowerDoor = 35,
  kLastTowerDoor = 54,
  kHalfPicture = 4,
};

// The door each mark stands for (door_spots.h), in the order of the marks. Of a dungeon with several it
// is the one to its boss.
static const uint8 kPendantDoor[kPendantMarks] = {7, 50, 11};
static const uint8 kCrystalDoor[kCrystalMarks] = {37, 42, 52, 51, 38, 44, 36};

// The mark the game's map asked for and the frame it did. It places a mark in the frame it asks, or not
// at all when the picture blinks, so an older answer must not reach the next sprite.
static SESSION_MARK int g_next_mark = kNoMark;
static uint8 g_next_frame;

static MovedPlace PlaceOfMark(int mark) {
  MovedPlace none = {0};
  int stage = savegame_map_icons_indicator;
  if (mark < 0) return none;
  if (stage == kStage_Elder && mark == 0) return MovedEntrances_Find(kElderDoor);
  if (stage == kStage_Hut && mark == 0) return MovedEntrances_Find(kHutDoor);
  if (stage == kStage_Pendants && mark < kPendantMarks) return MovedEntrances_Find(kPendantDoor[mark]);
  if (stage == kStage_CastleTower && mark == 0) return MovedEntrances_Find(kCastleTowerDoor);
  if (stage == kStage_LastTower && mark == 0) return MovedEntrances_Find(kLastTowerDoor);
  if (stage == kStage_Crystals && mark < kCrystalMarks) return MovedEntrances_Find(kCrystalDoor[mark]);
  return none;
}

bool MapMark_IsUnknown(int mark) {
  MovedPlace place = PlaceOfMark(mark);
  return place.moved && !place.known;
}

bool MapMark_IsInOtherWorld(int mark) {
  MovedPlace place = PlaceOfMark(mark);
  return place.moved && place.dark != (savegame_map_icons_indicator >= kStage_FirstDark);
}

bool MapMark_FindDoor(int mark, uint16 *x, uint16 *y, bool *dark) {
  MovedPlace place = PlaceOfMark(mark);
  if (!place.moved || !place.known) return false;
  *x = place.x;
  *y = place.y;
  *dark = place.dark;
  return true;
}

bool GameHook_MapMarkElsewhere(int mark) {
  bool skipped = MapMark_IsUnknown(mark) || MapMark_IsInOtherWorld(mark);
  g_next_mark = skipped ? kNoMark : mark;
  g_next_frame = frame_counter;
  return skipped;
}

void GameHook_MapMarkSpot(uint16 *x, uint16 *y) {
  bool dark;
  int mark = g_next_mark;
  g_next_mark = kNoMark;
  if (mark == kNoMark || g_next_frame != frame_counter || !MapMark_FindDoor(mark, x, y, &dark)) return;
  *x -= kHalfPicture;
  *y -= kHalfPicture;
}
