/* @layer core-game-hooks @kind native */
#include "game_hooks_internal.h"
#include "light_blades.h"
#include "light_scene.h"

enum {
  kFeet_InGrass = 2,
  kFirstBlades = 0xc8,
  kLastBlades = 0xca,
};

bool LightBlades_AreHidden(const OamEnt *entry) {
  return (g_light_scene_flags & kLightScene_Blades) != 0 && draw_water_ripples_or_grass == kFeet_InGrass
      && entry->charnum >= kFirstBlades && entry->charnum <= kLastBlades;
}
