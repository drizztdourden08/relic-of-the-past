/* @layer core-game-hooks @kind native */
// Leaves the game's overlay out of a drawn frame and keeps what the host needs to draw its own (hd_weather.h).
#include "game_hooks_internal.h"
#include "handheld/bee_shop.h"
#include "hd_weather.h"
#include "shown_area.h"

enum {
  kOverlayMistGrove = 0x97,
  kOverlayMistWoods = 0x9d,
  kOverlayCanopy = 0x9e,
  kOverlayRain = 0x9f,
  kLayerOverlay = 1,
  kModuleFirstOutdoor = 0x08,
  kModuleLastOutdoor = 0x12,
  kModeWorldMap = 7,
  kModulePreDungeon = 0x06,
  kModuleGameOver = 0x12,
  kModuleAttract = 0x14,
  kModuleSaveQuit = 0x17,
  kModuleFirstDone = 0x19,
  kPalaceNone = 0xff,
  kAmbientIds = 0x3f,
  kAreaSwordGrove = 0x80,
  kSpritePedestal = 0x62,
  kSpriteActive = 9,
  kStepWhiteFlash = 43,
  kFirstLandColor = 32,
  kLandColorsEnd = 128,
  kFullColors = 256,
};

// Where Link is for the sound of a shower: under the sky, near a door, over a map, or anywhere the rain is not heard.
enum { kPlace_Open,
       kPlace_NearDoor,
       kPlace_Map,
       kPlace_Elsewhere };

enum {
  kHeader_Hidden,
  kHeader_Overlay,
  kHeader_Area,
  kHeader_Stage,
  kHeader_Clock,
  kHeader_Brightness,
  kHeader_LinkX,
  kHeader_LinkY,
  kHeader_HasLamp,
  kHeader_Pedestal,
  kHeader_Colors,
  kHeader_Around,
  kHeader_Place,
  kHeader_Ambient,
  kHeader_Words,
};

static uint8 s_armed;
static uint8 s_kept_screens;
static bool s_changed;
static int32 s_header[kHeader_Words];

static uint8 KindOf(uint8 overlay) {
  switch (overlay) {
    case kOverlayRain: return kHdWeather_Rain;
    case kOverlayMistGrove:
    case kOverlayMistWoods: return kHdWeather_Mist;
    case kOverlayCanopy: return kHdWeather_Canopy;
    default: return 0;
  }
}

// The overlay number stays in memory indoors and on the title, so it counts only while the game draws an area.
static bool ShowsOverlay(const Ppu *ppu) {
  const uint8 module = main_module_index;
  return !player_is_indoors && ppu->mode != kModeWorldMap
      && module >= kModuleFirstOutdoor && module <= kModuleLastOutdoor
      && (ppu->screenEnabled[1] & kLayerOverlay) != 0;
}

static bool IsPlayed(uint8 module) {
  return module >= kModulePreDungeon && module < kModuleFirstDone && module != kModuleGameOver
      && module != kModuleAttract && module != kModuleSaveQuit;
}

// The rooms of the opening that hear the rain: from the ground floor up, without its two silent ones. A dungeon hears it at its door only.
static bool HearsOutside(void) {
  if (sign8(dung_cur_floor) || dungeon_room_index == 2 || dungeon_room_index == 18) return false;
  return BYTE(cur_palace_index_x2) == kPalaceNone || dungeon_room_index == kEntranceData_rooms[GameHook_EntranceRow(which_entrance)];
}

static int32 PlaceOf(const Ppu *ppu) {
  if (!IsPlayed(main_module_index)) return kPlace_Elsewhere;
  if (player_is_indoors) return HearsOutside() ? kPlace_NearDoor : kPlace_Elsewhere;
  return ppu->mode == kModeWorldMap ? kPlace_Map : kPlace_Open;
}

// What stands on the pedestal of the sword's grove: 0 nothing, else one more than the step of its scene, and
// kHdWeather_OtherItem with it when a seed laid something else than the sword there.
static int32 PedestalOf(void) {
  if (player_is_indoors || overworld_area_index != kAreaSwordGrove) return 0;
  for (int k = 0; k < 16; k++) {
    if (sprite_type[k] != kSpritePedestal || sprite_state[k] != kSpriteActive || sprite_subtype2[k] != 0) continue;
    return (sprite_ai_state[k] + 1) | (GameHook_PedestalShowsItem() ? kHdWeather_OtherItem : 0);
  }
  return 0;
}

static int Channels(uint16 color) { return (color & 31) + (color >> 5 & 31) + (color >> 10 & 31); }

// How much of its colors the grove shows, of kFullColors. The game fades this area in and out through the
// colors and leaves the brightness alone. The white flash of the sword's scene is no fade.
static int32 ColorsOf(void) {
  if (player_is_indoors || overworld_area_index != kAreaSwordGrove || submodule_index == kStepWhiteFlash) return kFullColors;
  int shown = 0, whole = 0;
  for (int i = kFirstLandColor; i < kLandColorsEnd; i++) {
    shown += Channels(main_palette_buffer[i]);
    whole += Channels(aux_palette_buffer[i]);
  }
  return whole == 0 || shown >= whole ? kFullColors : shown * kFullColors / whole;
}

static void KeepScene(const Ppu *ppu, uint8 hidden) {
  s_header[kHeader_Hidden] = hidden;
  s_header[kHeader_Overlay] = BYTE(overlay_index);
  s_header[kHeader_Area] = ShownArea();
  s_header[kHeader_Stage] = sram_progress_indicator;
  s_header[kHeader_Clock] = frame_counter;
  s_header[kHeader_Brightness] = ppu->forcedBlank ? 0 : ppu->brightness;
  s_header[kHeader_LinkX] = link_x_coord;
  s_header[kHeader_LinkY] = link_y_coord;
  s_header[kHeader_HasLamp] = link_item_torch != 0;
  s_header[kHeader_Pedestal] = PedestalOf();
  s_header[kHeader_Colors] = ColorsOf();
  s_header[kHeader_Around] = overworld_area_index;
  s_header[kHeader_Place] = PlaceOf(ppu);
  s_header[kHeader_Ambient] = sound_effect_ambient_last & kAmbientIds;
}

void GameHook_HdWeatherBegin(Ppu *ppu) {
  if (s_armed == 0) return;
  const uint8 hidden = ShowsOverlay(ppu) ? KindOf(BYTE(overlay_index)) & s_armed : 0;
  KeepScene(ppu, hidden);
  s_changed = hidden != 0;
  if (!s_changed) return;
  s_kept_screens = ppu->screenEnabled[1];
  ppu->screenEnabled[1] = s_kept_screens & ~kLayerOverlay;
}

void GameHook_HdWeatherEnd(Ppu *ppu) {
  if (!s_changed) return;
  s_changed = false;
  ppu->screenEnabled[1] = s_kept_screens;
}

uint8 HdWeather_Swap(uint8 kinds) {
  uint8 before = s_armed;
  s_armed = kinds;
  return before;
}

// |kinds| is a set of kHdWeather_*; 0 gives every layer back to the game.
EMSCRIPTEN_KEEPALIVE
void WasmHdWeatherArm(int kinds) {
  s_armed = (uint8)kinds;
  if (s_armed == 0) {
    memset(s_header, 0, sizeof(s_header));
    PuddleSteps_Clear();
  }
}

// The address of the header above, or 0 while the host draws no weather.
EMSCRIPTEN_KEEPALIVE
int WasmHdWeatherFrame(void) {
  return s_armed != 0 ? (int)(uintptr_t)s_header : 0;
}
