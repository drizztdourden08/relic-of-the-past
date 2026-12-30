/* @layer core-game-hooks @kind native */
// The bird's own map, for a flight that can end in either world.
//
// The numbers of the places that are not offered stay away. Left and right step through the offered ones
// and go on into the other world after the last; L, R and Select turn to the other world at once. A turn
// fades the map out, loads the other one through the game's own states and fades it in again.
#include "game_hooks_internal.h"
#include "src/load_gfx.h"
#include "flight.h"

enum {
  kState_FadeOut = 0,
  kState_LoadMap = 1,
  kState_SpriteSheets = 2,
  kState_Choice = 5,
  kFullLight = 15,
  kFadeStep = 3,
  kPad_Back = 10,       // up or left
  kPad_On = 5,          // down or right
  kPad_Arrows = 15,
  kPad_Shoulders = 0x30,
  kPad_Select = 0x20,
  kSound_Step = 32,
  kSound_Turn = 36,
  kTilemapDone = 1,
  kDarkMapBytes = 1024,
  kNmi_DarkMap = 21,
  kMapColours = 256,
};

static bool PickIsDark(void) { return (Flight_Picked() & kFlight_DarkPlace) != 0; }

static bool PlayerIsDark(void) { return savegame_is_darkworld != 0; }

static int FirstPlace(void) {
  int home = PlayerIsDark() ? kFlight_DarkPlace : 0;
  return Flight_Offers(home) ? home : Flight_NextPlace(home, 1);
}

// The game has just loaded the Light World's map in the colours of the world the player is in. One frame
// more puts the picked world's map and colours there. True while it takes that frame.
static bool DrawPickedWorld(void) {
  if (BYTE(dung_draw_width_indicator) == kTilemapDone) {
    BYTE(dung_draw_width_indicator) = 0;
    return false;
  }
  BYTE(dung_draw_width_indicator) = kTilemapDone;
  Flight_Pick(Flight_Picked());
  bool dark = PickIsDark();
  if (dark) {
    memcpy(&uvram, kDarkOverworldTilemap, kDarkMapBytes);
    nmi_subroutine_index = kNmi_DarkMap;
  }
  memcpy(main_palette_buffer, &kOverworldMapPaletteData[dark ? kMapColours / 2 : 0], kMapColours);
  LoadActualGearPalettes();
  flag_update_cgram_in_nmi++;
  return true;
}

static void Step(void) {
  int step = filtered_joypad_H & kPad_Back ? -1 : filtered_joypad_H & kPad_On ? 1
                                                                              : 0;
  bool turn = (filtered_joypad_L & kPad_Shoulders) != 0 || (filtered_joypad_H & kPad_Select) != 0;
  filtered_joypad_H &= ~kPad_Arrows;
  if (!step && !turn) return;
  bool was_dark = PickIsDark();
  Flight_Pick(turn ? Flight_PlaceInOtherWorld(Flight_Picked()) : Flight_NextPlace(Flight_Picked(), step));
  bool turns = PickIsDark() != was_dark;
  sound_effect_2 = turns ? kSound_Turn : kSound_Step;
  if (turns) INIDISP_copy = kFullLight - kFadeStep;
}

// Below full light the choice is on its way to the other world's map.
static bool TurnRuns(void) {
  if (INIDISP_copy >= kFullLight) return false;
  INIDISP_copy = INIDISP_copy > kFadeStep ? INIDISP_copy - kFadeStep : 0;
  if (INIDISP_copy == 0) overworld_map_state = kState_LoadMap;
  return true;
}

bool GameHook_FlightMap(void) {
  if (!Flight_On()) return false;
  switch (overworld_map_state) {
    case kState_FadeOut:
      BYTE(dung_draw_width_indicator) = 0;
      Flight_Pick(FirstPlace());
      return false;
    case kState_SpriteSheets: return DrawPickedWorld();
    case kState_Choice:
      if (TurnRuns()) return true;
      Step();
      return TurnRuns();
    default: return false;
  }
}

bool GameHook_FlightShowsNumber(int i) {
  return !Flight_On() || Flight_Offers(i | (Flight_Picked() & kFlight_DarkPlace));
}

bool GameHook_FlightShowsPlayer(void) { return !Flight_On() || PickIsDark() == PlayerIsDark(); }
