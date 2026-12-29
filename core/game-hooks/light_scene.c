/* @layer core-game-hooks @kind native */
// Light of the scene, the switch and the one read the host makes per picture (light_scene.h).
#include "game_hooks_internal.h"
#include "light_scene.h"
#include "light_scene_mask.h"
#include "sprite_replace_table.h"

uint8 g_light_scene_flags;

enum {
  kHeader_Mask,
  kHeader_Width,
  kHeader_Height,
  kHeader_Serial,
  kHeader_Cast,
  kHeader_CastCount,
  kHeader_Vram,
  kHeader_Cgram,
  kHeader_GroundTiles,
  kHeader_Attributes,
  kHeader_Brightness,
  kHeader_Stage,
  kHeader_Overlay,
  kHeader_Module,
  kHeader_Submodule,
  kHeader_Area,
  kHeader_IsBig,
  kHeader_IsFresh,
  kHeader_Pendants,
  kHeader_Words,
};

static int32 s_header[kHeader_Words];

// Where and when the drawn picture is. Kept with the frame, because a loaded state changes the memory a
// moment before the first picture of it is drawn.
void LightScene_KeepPlace(const Ppu *ppu) {
  s_header[kHeader_Brightness] = ppu->forcedBlank ? 0 : ppu->brightness;
  s_header[kHeader_Stage] = sram_progress_indicator;
  s_header[kHeader_Overlay] = overlay_index;
  s_header[kHeader_Module] = main_module_index;
  s_header[kHeader_Submodule] = submodule_index;
  s_header[kHeader_Area] = player_is_indoors ? -1 : overworld_area_index;
  s_header[kHeader_IsBig] = BYTE(overworld_area_is_big) != 0;
  s_header[kHeader_Pendants] = link_which_pendants;
}

// |flags| is a set of kLightScene_*; 0 ends the record and gives its memory back.
EMSCRIPTEN_KEEPALIVE
void WasmLightSceneArm(int flags) {
  g_light_scene_flags = (uint8)flags;
  ReplaceWatch_SetLight((flags & kLightScene_Record) != 0);
  if (!(flags & kLightScene_Record)) LightMask_Free();
}

// The address of the header above, or 0 while nothing is recorded. The mask stays 0 until a frame is drawn.
EMSCRIPTEN_KEEPALIVE
int WasmLightSceneFrame(void) {
  const LightMask *mask = LightMask_Last();
  if (!(g_light_scene_flags & kLightScene_Record)) return 0;
  int count = 0;
  const LightCast *cast = LightCast_All(&count);
  const Ppu *ppu = g_zenv.ppu;
  s_header[kHeader_Mask] = (int32)(uintptr_t)mask->data;
  s_header[kHeader_Width] = mask->width;
  s_header[kHeader_Height] = mask->height;
  s_header[kHeader_Serial] = (int32)mask->serial;
  s_header[kHeader_Cast] = (int32)(uintptr_t)cast;
  s_header[kHeader_CastCount] = count;
  s_header[kHeader_Vram] = (int32)(uintptr_t)ppu->vram;
  s_header[kHeader_Cgram] = (int32)(uintptr_t)ppu->cgram;
  s_header[kHeader_GroundTiles] = ppu->bgLayer[1].tileAdr;
  s_header[kHeader_Attributes] = (int32)(uintptr_t)GetMap8toTileAttr();
  s_header[kHeader_IsFresh] = mask->fresh && mask->data != NULL;
  return (int)(uintptr_t)s_header;
}
