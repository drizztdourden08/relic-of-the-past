/* @layer core-game-hooks @kind native */
// A room seen from another corner than the game's camera. The hardware's map repeats every 512 pixels, so a view
// past the room's edge would show its other end. Both floors are laid out once, and what lies beyond them has no
// tiles: there the picture under this one shows, or black.
#include "../game_hooks_internal.h"
#include "fluid_sight.h"

enum { kRoomTiles = 64, kBlankTile = 0x1ec,
       kScrollBlock = 1024,
       kTilePixels = 8,
       kPictureWidth = 256,
       kPictureHeight = 240 };

FluidRect Fluid_RoomRect(uint16 room) {
  return (FluidRect){(room & 15) * kFluid_AreaPixels, (room >> 4) * kFluid_AreaPixels, kFluid_AreaPixels, kFluid_AreaPixels};
}

FluidRect Fluid_QuarterRect(int quarter) {
  const FluidRect room = Fluid_RoomRect(dungeon_room_index);
  return (FluidRect){room.x + (quarter & 1) * room.w / 2, room.y + (quarter >> 1) * room.h / 2, room.w / 2, room.h / 2};
}

// A wall can divide a room into halves that are strange to each other. On the way in from another room only the half
// he comes into counts: the other one may be a place of its own, or a leftover of the building blocks that no way in
// the game leads to. The half he walks out of stays uncovered by itself (fluid_sight.c).
FluidRect Fluid_ShownPart(void) {
  const FluidRect room = Fluid_RoomRect(dungeon_room_index);
  if (Fluid_ShowsWholeRoom()) return room;
  const int across = quadrant_fullsize_x >> 1, down = quadrant_fullsize_y >> 1;
  const int left = clampi(room_bounds_x.v[across], room.x, room.x + room.w), top = clampi(room_bounds_y.v[down], room.y, room.y + room.h);
  const int right = clampi(room_bounds_x.v[across + 2] + kPictureWidth, left, room.x + room.w);
  const int bottom = clampi(room_bounds_y.v[down + 2] + kPictureHeight, top, room.y + room.h);
  return (FluidRect){left, top, right - left, bottom - top};
}

// Whether the game's camera goes from this quarter into the one beside it (or above or below it): no wall stands
// between them. The same question Dungeon_AdjustForRoomLayout asks for the quarter Link is in.
static bool IsOpenBeside(int quarter, bool across) {
  const uint8 forced = across ? (uint8)dung_unk2 : (uint8)(dung_unk2 >> 8), blown = across ? dung_blastwall_flag_x : dung_blastwall_flag_y;
  const uint8 flags = kLayoutQuadrantFlags[(dung_layout_and_starting_quadrant & ~3) | quarter];
  const int half = across ? quarter & 1 : quarter >> 1;
  return forced || blown || !(flags & ((across ? 1 : 4) << half));
}

uint32 Fluid_JoinedQuarters(int quarter) {
  uint32 joined = 1u << quarter;
  for (int pass = 0; pass < 3; pass++)
    for (int q = 0; q < 4; q++) {
      if (!(joined & (1u << q))) continue;
      if (IsOpenBeside(q, true)) joined |= 1u << (q ^ 1);
      if (IsOpenBeside(q, false)) joined |= 1u << (q ^ 2);
    }
  return joined;
}

FluidRect Fluid_JoinedPart(void) {
  const FluidRect room = Fluid_RoomRect(dungeon_room_index);
  const uint32 joined = Fluid_JoinedQuarters(link_quadrant_x | link_quadrant_y);
  const int left = joined & 0x5 ? 0 : 1, right = joined & 0xa ? 2 : 1, top = joined & 0x3 ? 0 : 1, bottom = joined & 0xc ? 2 : 1;
  const uint32 boxed = (left ? 0xa : right == 1 ? 0x5
                                                : 0xf)
                     & (top ? 0xc : bottom == 1 ? 0x3
                                                : 0xf);
  if (boxed != joined) return Fluid_ShownPart();
  return (FluidRect){room.x + left * room.w / 2, room.y + top * room.h / 2, (right - left) * room.w / 2, (bottom - top) * room.h / 2};
}

typedef struct {
  uint16 place;
  RoomBounds x, y;
  uint8 across, down, floor, palace;
  FluidRect part;
} RoomView;

static RoomView s_view;

void Fluid_NoteRoomView(void) {
  if (main_module_index != MODULE_DUNGEON && main_module_index != MODULE_OVERWORLD) return;
  if (submodule_index != 0 && !(main_module_index == MODULE_DUNGEON && submodule_index == 5)) return;
  if (!player_is_indoors) {
    s_view.place = overworld_screen_index;
    return;
  }
  s_view = (RoomView){.place = Fluid_PlaceNow(), .x = room_bounds_x, .y = room_bounds_y, .across = quadrant_fullsize_x, .down = quadrant_fullsize_y, .floor = link_is_on_lower_level, .palace = cur_palace_index_x2, .part = Fluid_UncoveredPart()};
}

uint8 Fluid_DoorLayerChanges(void) {
  return (s_view.floor != link_is_on_lower_level) | ((s_view.palace != cur_palace_index_x2) << 1);
}

uint16 Fluid_PlaceBefore(void) { return s_view.place; }
FluidRect Fluid_PartBefore(void) { return s_view.part; }

void Fluid_RestoreRoomView(void) {
  room_bounds_x = s_view.x, room_bounds_y = s_view.y;
  quadrant_fullsize_x = s_view.across, quadrant_fullsize_y = s_view.down;
}

static void LayPart(BgLayer *bg, const uint16 *words, FluidRect part, FluidRect room) {
  const int left = (part.x - room.x) / kTilePixels, top = (part.y - room.y) / kTilePixels;
  for (int y = top; y < top + part.h / kTilePixels; y++)
    memcpy(bg->world + y * kRoomTiles + left, words + y * kRoomTiles + left, (size_t)(part.w / kTilePixels) * sizeof(uint16));
}

// A floor that is only added to the picture from the sub screen (the scene of a maiden in her crystal) may not have
// holes: the mark of a hole would be added as a colour. It gets the game's own blank tile there.
static bool Lay(BgLayer *bg, const uint16 *words, FluidRect room, bool is_added) {
  if (!PpuEnsureWorldTilemap(bg)) return false;
  for (int i = 0; i < kRoomTiles * kRoomTiles; i++) bg->world[i] = is_added ? kBlankTile : 0;
  LayPart(bg, words, Fluid_ShownPart(), room);
  for (int q = 0; q < 4; q++)
    if (Fluid_QuarterShare(q)) LayPart(bg, words, Fluid_QuarterRect(q), room);
  bg->worldW = bg->worldH = kRoomTiles;
  bg->worldOffX = ((int)BG2HOFS_copy2 & ~(kScrollBlock - 1)) - room.x;
  bg->worldOffY = ((int)BG2VOFS_copy2 & ~(kScrollBlock - 1)) - room.y;
  bg->useWorld = true;
  return true;
}

bool Fluid_LayRoom(void) {
  const FluidRect room = Fluid_RoomRect(dungeon_room_index);
  return Lay(&g_zenv.ppu->bgLayer[1], dung_bg2, room, false) && Lay(&g_zenv.ppu->bgLayer[0], dung_bg1, room, (TM_copy & 1) == 0);
}
