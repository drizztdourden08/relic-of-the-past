/* @layer core-game-hooks @kind native */
// The view that follows the player over the borders. The game's own camera stays inside its area, because the
// enemies wake by it. The picture is drawn from another corner: the rest position the game gives the player in
// the open, without the stop at the area's edge. It stops where the next area does not fit the picture and at
// the end of the world.
#include "../game_hooks_internal.h"
#include "fluid_sight.h"

enum { kRestLeft = 127, kRestRight = 129, kRestTop = 119, kRestBottom = 121, kFeetX = 8, kFeetY = 12, kSnapPixels = 96,
       kGlidePixels = 5, kBaseWidth = 256, kBaseHeight = 224, kMostClosed = 128, kLeastBudgetX = 176, kLeastBudgetY = 160,
       kDarkPair = 0x4000, kEdgePoints = 4, kSettleShare = 7, kMostShift = 1024, kRowsOf240 = 16, kModule_SpecialArea = 11, kPictureWidth = 256, kPictureHeight = 224, kFirstPacked = 0x80, kMargin = 40 };

static int s_x, s_y, s_closed_count;
static bool s_known, s_glided;
static uint16 s_closed[kMostClosed];

static uint16 PairOf(int a, int b, bool dark) {
  a &= 0x3f, b &= 0x3f;
  return (uint16)((a < b ? a << 8 | b : b << 8 | a) | (dark ? kDarkPair : 0));
}

bool Fluid_BorderIsOpen(int from, int to) {
  uint16 pair = PairOf(from, to, savegame_is_darkworld != 0);
  for (int i = 0; i < s_closed_count; i++)
    if (s_closed[i] == pair) return false;
  return true;
}

// Names one border over which nothing is shown. A first area below 0 forgets all of them.
EMSCRIPTEN_KEEPALIVE
void WasmFluidCloseBorder(int from, int to, int dark) {
  if (from < 0) s_closed_count = 0;
  else if (s_closed_count < kMostClosed) s_closed[s_closed_count++] = PairOf(from, to, dark != 0);
}

static bool ClosedAt(int x, int y) {
  int head = Fluid_AreaAt(x, y), own = Fluid_AreaNow();
  return head < 0 || (head != own && !Fluid_BorderIsOpen(own, head));
}

static bool EdgeClosed(int x0, int y0, int x1, int y1) {
  for (int i = 0; i <= kEdgePoints; i++)
    if (ClosedAt(x0 + (x1 - x0) * i / kEdgePoints, y0 + (y1 - y0) * i / kEdgePoints)) return true;
  return false;
}

// The desert touches the grove diagonally. Both side neighbours of the
// grove are open, so checking those sides alone cannot see this corner.
static void KeepFromDesertCorner(int *x, int *y, int wide, int tall, int below, bool gliding) {
  if (savegame_is_darkworld) return;
  const int desert = 0x30, grove = 0x2a, north_path = 0x28;
  const int area = Fluid_AreaNow();
  if (area != desert && area != grove && area != north_path) return;
  const FluidRect land = Fluid_AreaRect(desert);
  if (area == grove) {
    const int overlap_x = land.x + land.w - (*x - wide);
    const int overlap_y = *y + kBaseHeight + below - land.y;
    if (overlap_x <= 0 || overlap_y <= 0) return;
    if (gliding) {
      // A straight step between views on opposite sides of the corner could
      // cut across the desert. Stay on the previous side until we clear it.
      if (s_x - wide >= land.x + land.w) { *x += overlap_x; return; }
      if (s_y + kBaseHeight + below <= land.y) { *y -= overlap_y; return; }
    }
    // Moving both axes by the smaller overlap slides continuously around
    // the corner, including when the two overlaps exchange order.
    const int step = IntMin(overlap_x, overlap_y);
    *x += step;
    *y -= step;
    // Arrive at the next side's limit on foot. This matters at the narrow
    // western grove trail, where the terrace immediately enforces its west wall.
    if (!gliding) {
      const int east_of_desert = IntMax(0, (int)link_x_coord + kFeetX - (land.x + land.w));
      const int north_of_desert = IntMax(0, land.y - ((int)link_y_coord + kFeetY));
      *x = IntMax(*x, land.x + land.w + wide - north_of_desert);
      *y = IntMin(*y, land.y - kBaseHeight - below + east_of_desert);
    }
    return;
  }
  // Only the trail at map8 columns 2 through 8 joins the north path to
  // the desert. The permitted view tapers across the shoulder of the trail.
  const int trail_end = land.x + 9 * 8;
  const int away = IntMax(0, (int)link_x_coord + kFeetX - trail_end);
  const int allowance = IntMax(0, kRestBottom + kFluid_FeetY + IntMax(tall, below) - away);
  if (area == north_path) *y = IntMin(*y, land.y - kBaseHeight - below + allowance);
  else *y = IntMax(*y, land.y + tall - allowance);
}

// The pond's east and south paths both open, but the east path's southern
// wall hides the castle beyond their shared corner. Start following that
// wall as soon as the viewport reaches it, before Link enters the east path.
static void KeepFromCastleCorner(int *x, int *y, int wide, int below, bool gliding) {
  if (Fluid_AreaNow() != 0x12) return;
  const FluidRect pond = Fluid_AreaRect(0x12);
  const int east = pond.x + pond.w, south = pond.y + pond.h;
  if (Fluid_BorderIsOpen(Fluid_AreaAt(east, south - 1), Fluid_AreaAt(east, south))) return;
  const int max_x = east - kBaseWidth - wide, max_y = south - kBaseHeight - below;
  const int across = *x - max_x, down = *y - max_y;
  if (across <= 0 || down <= 0) return;
  if (gliding && s_x <= max_x) { *x = max_x; return; }
  if (gliding && s_y <= max_y) { *y = max_y; return; }
  // Taper the movement on the free axis. By the time Link crosses into
  // the east path, the camera already tracks X at his walking speed.
  *x -= IntMin(across, IntMax(0, 2 * down - across));
  *y -= IntMin(down, IntMax(0, 2 * across - down));
}

static void KeepInOpenLand(int *x, int *y, bool gliding) {
  FluidRect a = Fluid_AreaRect(Fluid_AreaNow());
  int wide = g_zenv.ppu->extraLeftRight, tall = g_zenv.ppu->extraTopBottom;
  int below = tall ? tall : (g_config.extend_y ? kRowsOf240 : 0);
  int top = clampi(*y - tall, a.y, a.y + a.h - 1), bottom = clampi(*y + kBaseHeight + below - 1, a.y, a.y + a.h - 1);
  int left = clampi(*x - wide, a.x, a.x + a.w - 1), right = clampi(*x + kBaseWidth + wide - 1, a.x, a.x + a.w - 1);
  bool wide_view = kBaseWidth + 2 * wide > a.w, tall_view = kBaseHeight + tall + below > a.h;
  bool west = (wide_view || *x - wide < a.x) && EdgeClosed(a.x - 1, top, a.x - 1, bottom);
  bool east = (wide_view || *x + kBaseWidth + wide > a.x + a.w) && EdgeClosed(a.x + a.w, top, a.x + a.w, bottom);
  bool north = (tall_view || *y - tall < a.y) && EdgeClosed(left, a.y - 1, right, a.y - 1);
  bool south = (tall_view || *y + kBaseHeight + below > a.y + a.h) && EdgeClosed(left, a.y + a.h, right, a.y + a.h);
  if (west && east && wide_view) *x = a.x + (a.w - kBaseWidth) / 2;
  else if (west) *x = IntMax(*x, a.x + wide);
  else if (east) *x = IntMin(*x, a.x + a.w - kBaseWidth - wide);
  if (north && south && tall_view) *y = a.y + (a.h - kBaseHeight + tall - below) / 2;
  else if (north) *y = IntMax(*y, a.y + tall);
  else if (south) *y = IntMin(*y, a.y + a.h - kBaseHeight - below);
  KeepFromDesertCorner(x, y, wide, tall, below, gliding);
  KeepFromCastleCorner(x, y, wide, below, gliding);
}

static int Follow(int at, int feet, int low, int high) {
  return feet - at < low ? feet - low : feet - at > high ? feet - high : at;
}

void Fluid_ViewSet(int x, int y) { s_x = x, s_y = y, s_known = true; }

void Fluid_ViewPlace(int *x, int *y) {
  if (s_known) *x = s_x, *y = s_y;
  else Fluid_RestingPlace(x, y);
}

// A change moves the picture from where it stands now.
void Fluid_ViewHold(void) {
  int x, y;
  Fluid_ViewPlace(&x, &y);
  Fluid_ViewSet(x, y);
}

bool Fluid_ViewIsKnown(void) { return s_known; }

static uint32 s_moved_at;

void Fluid_ViewMove(int x, int y) {
  if (!s_known) return;
  s_moved_at = Fluid_ShownFrames();
  Fluid_ViewSet(s_x + x, s_y + y);
}

void Fluid_ViewGlide(int from_x, int from_y, float t) {
  s_glided = true;
  t = t * t * (3 - 2 * t);
  int x = from_x + (int)(((int)BG2HOFS_copy2 - from_x) * t);
  int y = from_y + (int)(((int)BG2VOFS_copy2 - from_y) * t);
  if (!hdr_dungeon_dark_with_lantern || Fluid_LightDrawsDark()) {
    x = clampi(x, s_x - kGlidePixels, s_x + kGlidePixels);
    y = clampi(y, s_y - kGlidePixels, s_y + kGlidePixels);
  }
  Fluid_ViewSet(x, y);
}

// The parts that ever draw a place from another corner than the game's camera.
bool Fluid_MovesView(void) { return Fluid_IsFlying() || Fluid_On(kFluid_Land | kFluid_Doors | kFluid_Rooms | kFluid_Stairs); }

static void FollowOverLand(void) {
  static int last_player_x, last_player_y;
  if (!s_known) s_x = BG2HOFS_copy2, s_y = BG2VOFS_copy2;
  int x = Follow(s_x, link_x_coord + kFeetX, kRestLeft, kRestRight);
  // A ledge hop moves the ground coordinate to its landing tile before Link descends.
  const int height = allow_scroll_z && link_z_coord != 0xffff ? link_z_coord : 0;
  int y = Follow(s_y, link_y_coord - height + kFeetY, kRestTop, kRestBottom);
  KeepInOpenLand(&x, &y, false);
  // A barrier can hold the view over 96px from its resting point even if
  // the player only took a single step. Snap only for a real relocation.
  if (s_known && abs(link_x_coord - last_player_x) <= kSnapPixels && abs(link_y_coord - last_player_y) <= kSnapPixels &&
      (abs(x - s_x) > kGlidePixels || abs(y - s_y) > kGlidePixels)) {
    x = clampi(x, s_x - kGlidePixels, s_x + kGlidePixels);
    y = clampi(y, s_y - kGlidePixels, s_y + kGlidePixels);
    KeepInOpenLand(&x, &y, true);
  }
  last_player_x = link_x_coord, last_player_y = link_y_coord;
  Fluid_ViewSet(x, y);
}

// Slowly at first: behind a door the old place still lies there, and it was drawn for the view it was left in.
static int Settle(int at, int goal) {
  const int passed = (int)(Fluid_ShownFrames() - s_moved_at);
  int way = goal - at, step = FluidMin(FluidMax(1, abs(way) / kSettleShare), 1 + passed / 3);
  if (player_is_indoors) step = FluidMin(step, kGlidePixels);
  return clampi(goal, at - step, at + step);
}

static int KeepNear(int view, int goal, int player, int size) {
  const int least = FluidMin(goal, player + kMargin - size), most = FluidMax(goal, player - kMargin / 2);
  return clampi(view, least, most);
}

static uint16 s_place;

void Fluid_ViewArrived(void) { s_place = Fluid_PlaceNow(); }

// After a change of place the view comes to rest where the game's camera stands, and is the game's own again.
static void SettleOnCamera(void) {
  if (!s_known || Fluid_IsWalkingIn() || Fluid_IsClimbing()) return;
  bool played = main_module_index == MODULE_DUNGEON || main_module_index == MODULE_OVERWORLD || main_module_index == kModule_SpecialArea;
  int x, y;
  Fluid_RestingPlace(&x, &y);
  // However slowly it begins, it never lets him walk out of the picture.
  Fluid_ViewSet(KeepNear(Settle(s_x, x), x, link_x_coord, kPictureWidth), KeepNear(Settle(s_y, y), y, link_y_coord, kPictureHeight));
  if (!played || (hdr_dungeon_dark_with_lantern && !Fluid_LightDrawsDark()) || (s_x == x && s_y == y)) s_known = false;
}

void Fluid_ViewFollow(void) {
  // A place that came any other way than through a change here, a loaded save for example, is seen from the game's
  // camera at once.
  if (s_place != Fluid_PlaceNow()) s_known = false;
  Fluid_ViewArrived();
  if (s_glided) {
    s_glided = false;
    return;
  }
  if (main_module_index == MODULE_MENU) return;
  if (Fluid_OutdoorsInPlay()) FollowOverLand();
  else SettleOnCamera();
}

int GameHook_FluidShiftBudget(bool vertical, int budget) {
  if (!Fluid_MovesView()) return budget;
  return FluidMax(budget, vertical ? kLeastBudgetY : kLeastBudgetX);
}

int GameHook_FluidMostShift(int budget) { return Fluid_MovesView() ? kMostShift : budget; }

// The areas beside the map lie packed in one tilemap. What is past the range of this one's camera is another.
static void KeepToCameraRange(BgLayer *bg) {
  if (!bg->useWorld) return;
  const int across = ((int)ow_scroll_vars0.xend - ow_scroll_vars0.xstart + kPictureWidth) >> 3;
  const int down = ((int)ow_scroll_vars0.yend - ow_scroll_vars0.ystart + kPictureHeight) >> 3;
  for (int y = 0; y < bg->worldH; y++) {
    const int from = y < down ? IntMin(across, bg->worldW) : 0;
    memset(bg->world + y * bg->worldW + from, 0, (size_t)(bg->worldW - from) * sizeof(uint16));
  }
}

// The drawn map of a small area is a few rows longer than the area. They hold what lay in memory before, and here
// the next area is seen below.
static void KeepToArea(BgLayer *bg) {
  const int side = BYTE(overworld_area_is_big) ? 128 : 64;
  if (bg->useWorld && bg->worldH > side) memset(bg->world + side * bg->worldW, 0, (size_t)(bg->worldH - side) * bg->worldW * sizeof(uint16));
}

// The tilted map of the world covers the whole screen, and its marks stand on it and not in the land.
static bool IsMapShown(void) { return main_module_index == MODULE_MENU && (BGMODE_copy & 7) == 7; }

void GameHook_FluidView(int module, int *left, int *right, int *top, int *bottom) {
  if (IsMapShown()) return;
  // In an area beside the map it stands at rest, once it has come there from where the player walked in.
  if (Fluid_On(kFluid_Land) && !s_known && !player_is_indoors && overworld_screen_index >= kFirstPacked &&
      (module == MODULE_OVERWORLD || module == kModule_SpecialArea)) {
    KeepToCameraRange(&g_zenv.ppu->bgLayer[1]);
    Fluid_LockToPicture(left, right, top, bottom);
    return;
  }
  const bool rests = submodule_index == 0 || module == kModule_SpecialArea || main_module_index == MODULE_MENU;
  if (Fluid_MovesView() && !s_known && rests && (module == MODULE_OVERWORLD || module == kModule_SpecialArea)) Fluid_LockToPicture(left, right, top, bottom);
  bool land = module == MODULE_OVERWORLD || (module == kModule_SpecialArea && s_known);
  if (!Fluid_MovesView() || !(land || module == MODULE_DUNGEON) || !(s_known || Fluid_SeesBeyond())) return;
  if (!land && !Fluid_LayRoom()) return;
  if (!player_is_indoors && overworld_screen_index >= kFirstPacked) KeepToCameraRange(&g_zenv.ppu->bgLayer[1]);
  else if (module == MODULE_OVERWORLD && Fluid_On(kFluid_Land | kFluid_Bird)) KeepToArea(&g_zenv.ppu->bgLayer[1]);
  int x, y;
  Fluid_ViewPlace(&x, &y);
  g_zenv.ppu->shiftsUpperLayer = true;
  g_zenv.ppu->cameraLockShiftX = (int)(int16)(BG2HOFS_copy2 - x);
  g_zenv.ppu->cameraLockShiftY = (int)(int16)(BG2VOFS_copy2 - y);
  g_zenv.ppu->renderFlags |= kPpuRenderFlags_BlackBackdrop;
  *left = *right = g_zenv.ppu->extraLeftRight;
  *top = *bottom = g_zenv.ppu->extraTopBottom;
  if (*top == 0 && (g_zenv.ppu->renderFlags & kPpuRenderFlags_Height240)) *bottom = kRowsOf240;
}

void Fluid_ViewForget(void) { s_known = s_glided = false; }
