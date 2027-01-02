/* @layer core-game-hooks @kind native */
// The view that follows the player over the borders. The game's own camera stays inside its area, because the
// enemies wake by it. The picture is drawn from another corner: the rest position the game gives the player in
// the open, without the stop at the area's edge. What must not be seen holds it back (fluid_bounds.c).
#include "../game_hooks_internal.h"
#include "fluid_sight.h"

enum { kRestLeft = 127,
       kRestRight = 129,
       kRestTop = 119,
       kRestBottom = 121,
       kFeetX = 8,
       kFeetY = 12,
       kSnapPixels = 96,
       kGlidePixels = 5,
       kFastest = 2,
       kMostClosed = 128,
       kLeastBudgetX = 176,
       kLeastBudgetY = 160,
       kDarkPair = 0x4000,
       kSettleShare = 7,
       kMostShift = 1024,
       kRowsOf240 = 16,
       kModule_SpecialArea = 11,
       kPictureWidth = 256,
       kPictureHeight = 224,
       kFirstPacked = 0x80,
       kMargin = 40 };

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

static int Follow(int at, int feet, int low, int high) {
  return feet - at < low ? feet - low : feet - at > high ? feet - high
                                                         : at;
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

// The view that only follows him, before the bounds move it. Whoever else has placed the view since is followed from there.
static int s_free_x, s_free_y, s_kept_x, s_kept_y;

static void FollowOverLand(void) {
  static int last_player_x, last_player_y;
  if (!s_known) s_x = BG2HOFS_copy2, s_y = BG2VOFS_copy2;
  if (!s_known || s_x != s_kept_x || s_y != s_kept_y) s_free_x = s_x, s_free_y = s_y;
  // A ledge hop moves the ground coordinate to its landing tile before Link descends.
  const int height = allow_scroll_z && (uint8)link_z_coord != 0xff ? link_z_coord : 0;
  const int player_x = link_x_coord, player_y = link_y_coord - height;
  s_free_x = Follow(s_free_x, player_x + kFeetX, kRestLeft, kRestRight);
  s_free_y = Follow(s_free_y, player_y + kFeetY, kRestTop, kRestBottom);
  int x = s_free_x, y = s_free_y;
  Fluid_KeepInBounds(player_x + kFluid_FeetX, player_y + kFluid_FeetY, &x, &y);
  const int step_x = abs(player_x - last_player_x), step_y = abs(link_y_coord - last_player_y);
  // Only a real relocation moves the view at once.
  if (s_known && step_x <= kSnapPixels && step_y <= kSnapPixels) {
    const int most = IntMax(kGlidePixels, kFastest * IntMax(step_x, step_y));
    x = clampi(x, s_x - most, s_x + most);
    y = clampi(y, s_y - most, s_y + most);
  }
  last_player_x = link_x_coord, last_player_y = link_y_coord;
  Fluid_ViewSet(x, y);
  s_kept_x = x, s_kept_y = y;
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

// A blow shakes the loaded place by its scroll alone. What lies beside it and over it has to shake along.
int GameHook_FluidShake(bool vertical) {
  if (!Fluid_On(kFluid_Land) || player_is_indoors) return 0;
  return (int16)(vertical ? BG2VOFS_copy - BG2VOFS_copy2 : BG2HOFS_copy - BG2HOFS_copy2);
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
  if (Fluid_On(kFluid_Land) && !s_known && !player_is_indoors && overworld_screen_index >= kFirstPacked && (module == MODULE_OVERWORLD || module == kModule_SpecialArea)) {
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
