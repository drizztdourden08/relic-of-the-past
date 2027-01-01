/* @layer core-game-hooks @kind native */
// Weather of the scene: the host draws its own rain, mist and sky, so the layer the game lays over an area
// is left out of the drawn picture, and the host is told which one it was.
//
// Nothing here writes the game's memory. Only the layer switch of the picture unit is changed, for the time
// of one draw, and put back after it. Off, the two hooks test one flag and the frame is the same byte for byte.
#ifndef GAME_HOOKS_HD_WEATHER_H
#define GAME_HOOKS_HD_WEATHER_H

#include "src/types.h"

struct Ppu;

// What the host draws itself; a set of these is handed to WasmHdWeatherArm.
enum {
  kHdWeather_Rain = 1,
  kHdWeather_Mist = 2,
  kHdWeather_Canopy = 4,
};

// Told with the step of the pedestal's scene: something else than the sword stands there.
enum { kHdWeather_OtherItem = 16 };

// Whether the last drawing of the pedestal showed another item than the blade (world_item_draws.c).
bool GameHook_PedestalShowsItem(void);

// Sets what the host draws itself for the next draw and returns what it was. Unlike the arming it keeps the
// record of the last picture (emscripten_original_frame.c).
uint8 HdWeather_Swap(uint8 kinds);

// Around the lines of a frame (ZeldaDrawPpuFrame).
void GameHook_HdWeatherBegin(struct Ppu *ppu);
void GameHook_HdWeatherEnd(struct Ppu *ppu);
bool GameHook_PuddleFootstep(void);
void PuddleSteps_Clear(void);

#endif  // GAME_HOOKS_HD_WEATHER_H
