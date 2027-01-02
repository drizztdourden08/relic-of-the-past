/* @layer core-game-hooks @kind native */
// Light of the scene, the switch and the one read the host makes per picture (light_scene.h).
#include "game_hooks_internal.h"
#include "dim_flashes.h"
#include "light_scene.h"
#include "light_scene_entries.h"
#include "light_scene_mask.h"
#include "light_scene_plain.h"
#include "shown_area.h"
#include "sprite_replace_table.h"

uint16 g_light_scene_flags;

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
  kHeader_Room,
  kHeader_RoomLight,
  kHeader_Facing,
  kHeader_RoomTiles,
  kHeader_RoomAttributes,
  kHeader_Plain,
  kHeader_Darkness,
  kHeader_LinkLight,
  kHeader_FromArea,
  kHeader_IsFromBig,
  kHeader_FrontShift,
  kHeader_RoomKinds,
  kHeader_DoorTypes,
  kHeader_DoorAddresses,
  kHeader_DoorDirections,
  kHeader_Circle,
  kHeader_Words = kHeader_Circle + 4,
};

// What the game itself does about the light of a room.
enum {
  kRoomLight_Dark = 1,
  kRoomLight_LampCone = 2,
  kRoomLight_Torches = 4,
};

static int32 s_header[kHeader_Words];

// The tasks of a room that slide a wall, and what the header says once the wall is out of the way.
enum {
  kTag_WallEast = 0x1c,
  kTag_WallWest = 0x1d,
  kFrontShift_Gone = 0x7fff,
};

static bool SlidesWall(uint8 tag) {
  return tag == kTag_WallEast || tag == kTag_WallWest;
}

// A moving wall is drawn on a layer of its own that slides over the room. Its tiles keep their place in the
// room's map, so the host needs the pixels it has moved. The game clears the task when the wall has arrived.
static int32 FrontShift(void) {
  const int32 moved = (int16)dung_floor_x_offs;
  return moved == 0 || SlidesWall(dung_hdr_tag[0]) || SlidesWall(dung_hdr_tag[1]) ? moved : kFrontShift_Gone;
}

// The area Link stood in when the last screen change began. The picture of the change shows both.
static void KeepFromArea(void) {
  if (submodule_index != 0) return;
  s_header[kHeader_FromArea] = ShownArea();
  s_header[kHeader_IsFromBig] = BYTE(overworld_area_is_big) != 0;
}

static int RoomLight(void) {
  if (!dung_want_lights_out) return 0;
  return kRoomLight_Dark | (hdr_dungeon_dark_with_lantern ? kRoomLight_LampCone : 0) | (dung_num_lit_torches ? kRoomLight_Torches : 0);
}

// Where and when the drawn picture is. Kept with the frame, because a loaded state changes the memory a
// moment before the first picture of it is drawn.
void LightScene_KeepPlace(const Ppu *ppu) {
  s_header[kHeader_Brightness] = ppu->forcedBlank ? 0 : ppu->brightness;
  s_header[kHeader_Stage] = sram_progress_indicator;
  s_header[kHeader_Overlay] = overlay_index;
  s_header[kHeader_Module] = main_module_index;
  s_header[kHeader_Submodule] = submodule_index;
  s_header[kHeader_Area] = ShownArea();
  s_header[kHeader_IsBig] = BYTE(overworld_area_is_big) != 0;
  s_header[kHeader_Pendants] = link_which_pendants;
  s_header[kHeader_Room] = g_light_scene_flags & kLightScene_Rooms ? ShownRoom() : -1;
  s_header[kHeader_RoomLight] = RoomLight();
  s_header[kHeader_Facing] = link_direction_facing >> 1;
  s_header[kHeader_Darkness] = dung_want_lights_out ? overworld_fixed_color_plusminus : 0;
  s_header[kHeader_LinkLight] = GameHook_CarriesDarkRoomLight();
  s_header[kHeader_FrontShift] = FrontShift();
  IrisCircle_InPicture(&s_header[kHeader_Circle]);
  KeepFromArea();
}

// |flags| is a set of kLightScene_*; 0 ends the record and gives its memory back.
EMSCRIPTEN_KEEPALIVE
void WasmLightSceneArm(int flags) {
  g_light_scene_flags = (uint16)flags;
  ReplaceWatch_SetLight((flags & kLightScene_Record) != 0);
  if (!(flags & kLightScene_Record)) LightMask_Free();
  if ((flags & (kLightScene_Record | kLightScene_Entries)) != (kLightScene_Record | kLightScene_Entries)) LightEntries_Free();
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
  s_header[kHeader_Cgram] = (int32)(uintptr_t)DimFlashes_ShownColors(ppu);
  s_header[kHeader_GroundTiles] = ppu->bgLayer[1].tileAdr;
  s_header[kHeader_Attributes] = (int32)(uintptr_t)GetMap8toTileAttr();
  // Both floors of a room, 64 x 64 tilemap words each, and what each tile picture is made of. The game sets
  // some places apart from their picture (a wall that can be bombed); those are not told, so the light
  // cannot show them either.
  s_header[kHeader_RoomTiles] = (int32)(uintptr_t)dung_bg2;
  s_header[kHeader_RoomAttributes] = (int32)(uintptr_t)attributes_for_tile;
  // What may be walked on, both floors. The host reads only the open ways to the next rooms from it.
  s_header[kHeader_RoomKinds] = (int32)(uintptr_t)dung_bg2_attr_table;
  s_header[kHeader_DoorTypes] = (int32)(uintptr_t)door_type_and_slot;
  s_header[kHeader_DoorAddresses] = (int32)(uintptr_t)dung_door_tilemap_address;
  s_header[kHeader_DoorDirections] = (int32)(uintptr_t)dung_door_direction;
  const LightPlain *plain = LightPlain_Last();
  s_header[kHeader_Plain] = plain->fresh ? (int32)(uintptr_t)plain->data : 0;
  s_header[kHeader_IsFresh] = mask->fresh && mask->data != NULL;
  return (int)(uintptr_t)s_header;
}
