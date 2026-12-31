/* @layer core-game-hooks @kind native */
// Where a file was saved, in six bytes of the save (save_bytes.h, SRM_SAVED_PLACE), and the question
// at the start of a file.
//
// Under the sky it is the spot itself. In a dungeon it is the entrance Link came in by, where the
// original goes on after a death too. A house or a cave is remembered by the spot before its door,
// since the original forgets with the file which door leads out again.
#include "handheld.h"
#include "saving.h"
#include "saved_place.h"
#include "start_question.h"

#include "game_hooks_internal.h"
#include "gba_alttp.h"
#include "save_bytes.h"
#include "src/messaging.h"

enum {
  kFirstSpecialArea = 0x80,
  kDarkWorld = 0x40,
  kStageRescued = 2,
  kStageDarkWorldKept = 3,
  kNoPalace = 0xff,
  kStart_OldMan = 5,
  kFollower_OldMan = 4,
  kModule_LoadFile = 5,
  kRoom_Home = 0x104,
};

static uint8 *Bytes(void) { return g_ram + SRM_SAVED_PLACE; }

static void Write(uint8 kind, uint8 area, uint16 x, uint16 y) {
  uint8 *b = Bytes();
  b[0] = kind;
  b[1] = area;
  WORD(b[2]) = x;
  WORD(b[4]) = y;
}

static void NoteOutdoors(uint16 area, uint16 x, uint16 y) {
  bool stays = !(area & kDarkWorld) || !GameHook_QuitLeavesDarkWorld(sram_progress_indicator < kStageDarkWorldKept);
  bool is_known = area < kFirstSpecialArea && (x | y) != 0;
  if (stays && is_known) Write(kSavedPlace_Outdoors, (uint8)area, x, y);
  else Write(kSavedPlace_None, 0, 0, 0);
}

void SavedPlace_Note(void) {
  if (!Handheld(kHandheld_StartFromSavedPlace))
    return;
  if (!player_is_indoors) {
    bool is_special = overworld_screen_index >= kFirstSpecialArea;
    if (is_special) NoteOutdoors(overworld_area_index_spexit, link_x_coord_spexit, link_y_coord_spexit);
    else NoteOutdoors(overworld_screen_index, link_x_coord, link_y_coord);
  } else if (BYTE(cur_palace_index_x2) == kNoPalace) {
    NoteOutdoors(overworld_screen_index_exit, link_x_coord_exit, link_y_coord_exit);
  } else if (GbaAlttp_IsBankRoom(dungeon_room_index)) {
    Write(kSavedPlace_None, 0, 0, 0);
  } else {
    Write(kSavedPlace_Dungeon, savegame_is_darkworld, WORD(which_entrance), 0);
  }
}

// Asked once, as a file is entered. A death goes on by the original's own rules, and so does the old
// man, who waits where he was left.
bool GameHook_OffersSavedPlace(void) {
  uint8 *b = Bytes();
  if (b[0] & kSavedPlace_Asked) {
    b[0] &= ~kSavedPlace_Asked;
    return false;
  }
  if (!Handheld(kHandheld_StartFromSavedPlace) || b[0] == kSavedPlace_None || death_var5 || mosaic_level)
    return false;
  if (sram_progress_indicator < kStageRescued || which_starting_point == kStart_OldMan || follower_indicator == kFollower_OldMan)
    return false;
  if (!DialogueLineExists(kSaveMenuLine_Start))
    return false;
  b[0] |= kSavedPlace_Asked;
  StartQuestion_Open(kSaveMenuLine_Start);
  return true;
}

bool SavedPlace_IsAsking(void) {
  return (Bytes()[0] & kSavedPlace_Asked) != 0;
}

bool SavedPlace_Answered(void) {
  uint8 *b = Bytes();
  if (!(b[0] & kSavedPlace_Asked))
    return false;
  if (choice_in_multiselect_box) {
    main_module_index = kModule_LoadFile;
    return true;
  }
  b[0] &= ~kSavedPlace_Asked;
  if (b[0] == kSavedPlace_Dungeon) {
    SavedPlace_EnterDungeon(b[1], WORD(b[2]));
  } else {
    b[0] |= kSavedPlace_Arrives;
    SavedPlace_EnterArea(b[1], WORD(b[2]), WORD(b[4]));
  }
  return true;
}

// The room he came from is his house from here on, since the loader was told of none that exists.
bool GameHook_ArrivesStanding(void) {
  uint8 *b = Bytes();
  if (!(b[0] & kSavedPlace_Arrives))
    return false;
  b[0] &= ~kSavedPlace_Arrives;
  dungeon_room_index = kRoom_Home;
  return true;
}
