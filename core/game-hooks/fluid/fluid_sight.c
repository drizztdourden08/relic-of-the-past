/* @layer core-game-hooks @kind native */
// What a player inside a building has uncovered. The room behind an open door, and the other half of a divided
// room, lie in black until he can see through the way there. Then the black goes from all of it, and it stays
// uncovered as long as any of it is in the picture. The sight stops at what stops his steps: walls, shut doors,
// cracked walls. So a hidden way shows nothing before the game has opened it.
#include "../game_hooks_internal.h"
#include "src/dungeon.h"
#include "fluid_sight.h"

enum { kCells = 64,
       kCellPixels = 8,
       kHalf = 32,
       kFadeFrames = 20,
       kLookEvery = 3,
       kStep = 4,
       kClose = 10,
       kFeetDown = 20,
       kDoorFirst = 0x80,
       kDoorEnd = 0xb0,
       kWayOutside = 0x8e,
       kShutFirst = 0xf0,
       kUpperFloor = 0x1000,
       kOutside = 0xffff,
       kSlack = 18,
       kRoomPixels = kCells * kCellPixels };

enum { kSide_None,
       kSide_Wanted,
       kSide_Shown,
       kSide_Near,
       kSide_Held };

typedef struct {
  bool seen, ready;  // seen from here; the host has the picture of it
  bool near, held;   // a way exists, so the host can load the room ahead; it has it, still under the black
  uint8 cell;        // where along the side the way is
  uint32 since;
  FluidRect part;    // what of the room behind may be shown, in pixels of the world
} Side;

static Side s_side[kFluid_Sides];
static bool s_quarter_seen[4];
static uint32 s_quarter_since[4];
static uint16 s_room;

static const uint8 *Kinds(void) { return dung_bg2_attr_table + (link_is_on_lower_level ? kUpperFloor : 0); }

// The Elder House interiors are separate rooms reached by crossing a doorway.
static bool IsElderHouse(void) {
  return dungeon_room_index == 0xf2 || dungeon_room_index == 0xf3;
}

static bool StopsSight(int x, int y) {
  uint8 kind = Kinds()[(y & (kCells - 1)) * kCells + (x & (kCells - 1))];
  return kind == 1 || kind == 3 || kind == 4 || kind >= kShutFirst;
}

static bool IsWay(int x, int y) {
  uint8 kind = Kinds()[y * kCells + x];
  return kind >= kDoorFirst && kind < kDoorEnd && kind != kWayOutside;
}

// A straight line from the player's feet to a cell of the room.
static bool CanSee(int cell_x, int cell_y) {
  int x = (link_x_coord & 0x1ff) + kFluid_FeetX, y = (link_y_coord & 0x1ff) + kFeetDown;
  int way_x = cell_x * kCellPixels + kStep - x, way_y = cell_y * kCellPixels + kStep - y;
  int steps = FluidMax(1, FluidMax(abs(way_x), abs(way_y)) / kStep);
  for (int i = 1; i < steps - kClose / kStep; i++)
    if (StopsSight((x + way_x * i / steps) >> 3, (y + way_y * i / steps) >> 3)) return false;
  return true;
}

static int DistanceTo(int cell_x, int cell_y) {
  return FluidMax(abs(cell_x * kCellPixels - (link_x_coord & 0x1ff)), abs(cell_y * kCellPixels - (link_y_coord & 0x1ff)));
}

static void NoteSeen(Side *side, uint8 cell) {
  const bool ready = side->held && side->cell == cell;
  *side = (Side){.seen = true, .ready = ready, .cell = cell, .since = Fluid_ShownFrames(), .part = side->part};
}

static void NoteNear(Side *side, int cell) {
  if (!side->near && cell >= 0) *side = (Side){.near = true, .cell = (uint8)cell};
  else if (side->near && cell < 0) memset(side, 0, sizeof(*side));
}

static void LookAtSide(int side) {
  const bool across = side == kFluid_Right || side == kFluid_Left;
  const int edge = side == kFluid_Right || side == kFluid_Down ? kCells - 1 : 0;
  int nearest = kRoomPixels, cell = -1;
  for (int i = 1; i < kCells - 1; i++) {
    int x = across ? edge : i, y = across ? i : edge;
    if (!IsWay(x, y) || !IsWay(across ? x : x + 1, across ? y + 1 : y)) continue;
    if (!IsElderHouse() && CanSee(x, y)) {
      NoteSeen(&s_side[side], (uint8)i);
      return;
    }
    const int distance = DistanceTo(x, y);
    if (distance < nearest) nearest = distance, cell = i;
  }
  NoteNear(&s_side[side], cell);
}

static bool Meets(FluidRect a, FluidRect b) {
  return a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
}

// What no wall divides from it comes along, or the black would cut a cave in two where the eye sees none.
static uint32 Uncover(int quarter, uint32 since) {
  const uint32 joined = Fluid_JoinedQuarters(quarter);
  for (int q = 0; q < 4; q++) {
    if (!(joined & (1u << q)) || s_quarter_seen[q]) continue;
    s_quarter_seen[q] = true, s_quarter_since[q] = since;
  }
  return joined;
}

// A way in the wall between two halves of the room.
static void LookAtHalves(void) {
  const uint32 now = Fluid_ShownFrames();
  for (int i = 1; i < kCells - 1; i++) {
    if (IsWay(kHalf, i) && CanSee(kHalf, i)) Uncover(i / kHalf * 2, now), Uncover(i / kHalf * 2 + 1, now);
    if (IsWay(i, kHalf) && CanSee(i, kHalf)) Uncover(i / kHalf, now), Uncover(i / kHalf + 2, now);
  }
}

static FluidRect Picture(void) {
  int x, y;
  Fluid_ViewPlace(&x, &y);
  const Ppu *ppu = g_zenv.ppu;
  return (FluidRect){x - ppu->extraLeftRight, y - ppu->extraTopBottom, 256 + 2 * ppu->extraLeftRight, 240 + 2 * ppu->extraTopBottom};
}

// The half he stands in, and whatever the game's own frame shows: in two rooms it stands across both halves. Gives
// back the quarters.
static uint32 NoteOwnHalf(uint32 since) {
  uint32 own = 0;
  const FluidRect shown = Fluid_ShownPart(), frame = {BG2HOFS_copy2 + kSlack, BG2VOFS_copy2 + kSlack, 256 - 2 * kSlack, 224 - 2 * kSlack};
  for (int q = 0; q < 4; q++)
    if (Meets(shown, Fluid_QuarterRect(q)) || Meets(frame, Fluid_QuarterRect(q))) own |= Uncover(q, since);
  return own;
}

// The new half is there at once when it was uncovered before he went in, and comes out of the black otherwise.
void Fluid_SightEnter(int from_side, FluidRect left) {
  const bool was_seen = from_side < 0 || s_side[from_side ^ 1].ready;
  memset(s_side, 0, sizeof(s_side));
  memset(s_quarter_seen, 0, sizeof(s_quarter_seen));
  s_room = dungeon_room_index;
  NoteOwnHalf(Fluid_ShownFrames() - (was_seen ? kFadeFrames : 0));
  if (from_side >= 0 && !IsElderHouse()) s_side[from_side] = (Side){.seen = true, .ready = true, .since = Fluid_ShownFrames() - kFadeFrames, .part = left};
}

void Fluid_SightFrame(void) {
  if (!Fluid_On(kFluid_Rooms)) return;
  if (!player_is_indoors) {
    s_room = kOutside;
    return;
  }
  if (s_room != dungeon_room_index) Fluid_SightEnter(-1, (FluidRect){0});
  if (main_module_index != MODULE_DUNGEON || submodule_index != 0) return;
  const FluidRect picture = Picture();
  const uint32 own = NoteOwnHalf(Fluid_ShownFrames());
  for (int q = 0; q < 4; q++)
    if (!(own & (1u << q)) && !Meets(picture, Fluid_QuarterRect(q))) s_quarter_seen[q] = false;
  for (int i = 0; i < kFluid_Sides; i++)
    if (s_side[i].ready && !Meets(picture, s_side[i].part)) s_side[i].seen = s_side[i].ready = false;
  if (Fluid_ShownFrames() % kLookEvery || (hdr_dungeon_dark_with_lantern && !Fluid_LightDrawsDark()) || Fluid_IsWalkingIn() || Fluid_IsClimbing()) return;
  for (int i = 0; i < kFluid_Sides; i++)
    if (!s_side[i].seen) LookAtSide(i);
  LookAtHalves();
}

static int ShareSince(uint32 since) {
  uint32 passed = Fluid_ShownFrames() - since;
  return passed >= kFadeFrames ? kFluid_Whole : (int)passed * kFluid_Whole / kFadeFrames;
}

int Fluid_QuarterShare(int quarter) {
  if (IsElderHouse()) {
    int own = ((link_x_coord >> 8) & 1) + 2 * ((link_y_coord >> 8) & 1);
    return quarter == own ? kFluid_Whole : 0;
  }
  return s_room == dungeon_room_index && s_quarter_seen[quarter] ? ShareSince(s_quarter_since[quarter]) : 0;
}

FluidRect Fluid_UncoveredPart(void) {
  FluidRect part = Fluid_ShownPart();
  for (int q = 0; q < 4; q++) {
    if (!Fluid_QuarterShare(q)) continue;
    const FluidRect r = Fluid_QuarterRect(q);
    const int right = FluidMax(part.x + part.w, r.x + r.w), bottom = FluidMax(part.y + part.h, r.y + r.h);
    part.x = FluidMin(part.x, r.x), part.y = FluidMin(part.y, r.y);
    part.w = right - part.x, part.h = bottom - part.y;
  }
  return part;
}

const FluidRect *Fluid_SidePart(int side, int *share) {
  *share = s_side[side].ready ? ShareSince(s_side[side].since) : 0;
  return &s_side[side].part;
}

bool Fluid_SeesBeyond(void) {
  if (!Fluid_On(kFluid_Rooms) || !player_is_indoors || s_room != dungeon_room_index) return false;
  for (int i = 0; i < kFluid_Sides; i++)
    if (s_side[i].ready) return true;
  FluidRect own = Fluid_ShownPart();
  for (int q = 0; q < 4; q++)
    if (s_quarter_seen[q] && !Meets(own, Fluid_QuarterRect(q))) return true;
  return false;
}

// For the host, six numbers a side (right, left, down, up). First: 0 nothing to do, 1 the room behind it is
// wanted, 2 it is there and shown, 3 it will be wanted soon, 4 it is there and stays under the black. Then what of it is uncovered: left, top, width and height in pixels of the world, and how much of
// the black is gone, 0 to 256.
EMSCRIPTEN_KEEPALIVE
int WasmFluidSides(void) {
  static int32 out[kFluid_Sides][6];
  for (int i = 0; i < kFluid_Sides; i++) {
    const Side *side = &s_side[i];
    out[i][0] = side->ready ? kSide_Shown : side->seen ? kSide_Wanted
                                        : side->held   ? kSide_Held
                                        : side->near   ? kSide_Near
                                                       : kSide_None;
    out[i][1] = side->part.x, out[i][2] = side->part.y, out[i][3] = side->part.w, out[i][4] = side->part.h;
    out[i][5] = side->ready ? ShareSince(side->since) : 0;
  }
  return (int)(uintptr_t)out;
}

// How much of the black is gone from each quarter of the loaded room, 0 to 256: upper left, upper right, lower left,
// lower right, 256 pixels each. All of it while no part of the fluid world covers rooms.
EMSCRIPTEN_KEEPALIVE
int WasmFluidUncovered(void) {
  static int32 out[4];
  for (int q = 0; q < 4; q++) out[q] = Fluid_On(kFluid_Rooms) && s_room == dungeon_room_index ? Fluid_QuarterShare(q) : kFluid_Whole;
  return (int)(uintptr_t)out;
}

// The host has the room behind |side|. The black goes from this part of it, at once or as soon as he sees it.
EMSCRIPTEN_KEEPALIVE
void WasmFluidUncover(int side, int x, int y, int width, int height) {
  if (side < 0 || side >= kFluid_Sides || (!s_side[side].seen && !s_side[side].near)) return;
  s_side[side].part = (FluidRect){x, y, width, height};
  s_side[side].since = Fluid_ShownFrames();
  s_side[side].ready = s_side[side].seen, s_side[side].held = !s_side[side].seen;
}

int Fluid_WayOf(int side) { return s_side[side].cell; }

void Fluid_SightForget(void) { s_room = kOutside; }
