/* @layer core-game-hooks @kind native */
// A change of room has a last step, and two things keep the game from it. The fade back to light can be over
// before he has walked out of the door: the next step then counts a fade that never reaches its end, and every
// colour runs through all its values, a full screen flash for a quarter of an hour. Or a step waits for
// something that does not come. Here the first is caught as soon as the fade has passed its end, before a
// colour jumps, the second after a time no real change needs. The room is lit and the game's own last step gives the player back.
#include "room_change_end.h"
#include "gba_alttp.h"
#include "session_marks.h"
#include "src/features.h"
#include "src/variables.h"
#include <string.h>

enum { kModuleRoom = 7,
       kInsideRoom = 1,
       kBetweenRooms = 2,
       kLastStepInside = 7,
       kLastStepBetween = 15,
       kLongestFade = 0x1f,
       kLongestChange = 600,
       kPaletteColours = 256 };

static SESSION_MARK uint16 g_frames;

static bool GuardOn(void) {
  return (enhanced_features2 & kFeatures2_SkipDungeonUpdateAfterModuleExit) != 0 || GbaAlttp_IsBakedRoomActive();
}

static bool IsChanging(void) {
  return main_module_index == kModuleRoom && (submodule_index == kInsideRoom || submodule_index == kBetweenRooms);
}

static void LightTheRoom(void) {
  memcpy(main_palette_buffer, aux_palette_buffer, kPaletteColours * sizeof(uint16));
  palette_filter_countdown = 0;
  darkening_or_lightening_screen = 0;
  flag_update_cgram_in_nmi++;
}

static void EndChange(void) {
  LightTheRoom();
  BYTE(force_move_any_direction) = 0;
  byte_7E004E = 0;
  overworld_screen_transition = 0;
  subsubmodule_index = submodule_index == kInsideRoom ? kLastStepInside : kLastStepBetween;
}

void RoomChangeEnd_FrameEnd(void) {
  g_frames = IsChanging() ? g_frames + 1 : 0;
  if (!g_frames || !GuardOn()) return;
  uint8 last = submodule_index == kInsideRoom ? kLastStepInside : kLastStepBetween;
  if (subsubmodule_index >= last || (palette_filter_countdown <= kLongestFade && g_frames <= kLongestChange)) return;
  EndChange();
}
