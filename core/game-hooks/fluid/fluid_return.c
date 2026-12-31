/* @layer core-game-hooks @kind native */
// The way back into a place that is still in the picture. The game has put everything to its starting place, as
// it always does. What had not walked home vanishes where it stands and appears at its place, a killed enemy
// appears at its place, and cut ground is whole again. None of it counts, hits or drops before a change there and
// back would have ended in the original, so nothing is quicker to win than it was.
#include "../game_hooks_internal.h"
#include "src/overworld.h"
#include "src/sprite.h"
#include "fluid_state.h"

enum { kTwoCrossings = 103, kCloudCovers = 12, kPuffCovers = 8, kLeastWait = kCloudCovers + kPuffCovers, kStateAlive = 9,
       kStateSpawning = 8, kNearHomePixels = 24, kNearPlayer = 24 };

typedef enum { kStep_Unseen, kStep_Free, kStep_Vanishing, kStep_Away } ReturnStep;

typedef struct {
  ReturnStep step;
  uint16 block, home_x, home_y;
  uint32 hidden_at, back_at;
  bool shot_through;
} Returning;

static Returning s_back[kFluid_Sprites];
static FluidLeftPlace *s_place;
static uint32 s_arrived_at, s_ends_at;
static uint16 s_whole_word[128];
static bool s_cut_waits[128], s_drawing;

static uint32 Now(void) { return Fluid_ShownFrames(); }

static uint32 BackAt(void) { return (uint32)FluidMax((int)(s_arrived_at + kLeastWait), (int)(s_place->left_at + kTwoCrossings)); }

static const FluidLeftSprite *Kept(uint16 block) {
  for (int i = 0; i < s_place->count; i++)
    if (s_place->sprites[i].block == block) return &s_place->sprites[i];
  return NULL;
}

static bool WasThere(uint16 block) { return s_place->was_there[block >> 3] & (0x80 >> (block & 7)); }

static void Begin(int k) {
  Returning *r = &s_back[k];
  *r = (Returning){ .step = kStep_Free, .block = sprite_N_word[k] };
  if (r->block >= kFluid_OutdoorBlocks || !WasThere(r->block)) return;
  const FluidLeftSprite *kept = Kept(r->block);
  int x = 0, y = 0;
  bool home = kept != NULL && Fluid_WalkHome(kept, (int)(s_arrived_at - s_place->left_at), &x, &y);
  if (home) return;
  int home_x, home_y;
  Fluid_HomeOf(r->block, &home_x, &home_y);
  r->home_x = (uint16)home_x, r->home_y = (uint16)home_y;
  r->back_at = BackAt();
  r->step = kStep_Away;
  r->hidden_at = Now();
  if (kept == NULL) return;
  Sprite_SetX(k, (uint16)x), Sprite_SetY(k, (uint16)y);
  r->step = kStep_Vanishing;
  r->hidden_at = Now() + kPuffCovers;
}

// Drawn where it stands, without a will of its own.
static void DrawStill(int k) {
  uint8 frozen = flag_unk1;
  flag_unk1 = 1;
  s_drawing = true;
  Sprite_ExecuteSingle(k);
  s_drawing = false;
  flag_unk1 = frozen;
}

static bool PlayerIsAt(const Returning *r) {
  return abs((int16)(link_x_coord - r->home_x)) < kNearPlayer && abs((int16)(link_y_coord + 8 - r->home_y)) < kNearPlayer;
}

bool GameHook_FluidWaits(int k) {
  if (s_place == NULL || s_drawing || Fluid_IsHidden() || sprite_state[k] < kStateSpawning) return false;
  Returning *r = &s_back[k];
  if (r->step == kStep_Unseen || r->block != sprite_N_word[k]) Begin(k);
  if (r->step == kStep_Free) return false;
  sprite_ignore_projectile[k] = 1;
  if (r->step == kStep_Vanishing) {
    DrawStill(k);
    if (Now() < r->hidden_at) return true;
    r->step = kStep_Away;
    Sprite_SetX(k, r->home_x), Sprite_SetY(k, r->home_y);
    return true;
  }
  if (Now() < r->back_at || PlayerIsAt(r)) return true;
  r->step = kStep_Free;
  sprite_ignore_projectile[k] = 0;
  return false;
}

static bool PlayerStandsOn(uint16 pos) {
  FluidRect a = Fluid_AreaRect(Fluid_AreaNow());
  int x = a.x + ((pos >> 1) & 63) * 16, y = a.y + (pos >> 7) * 16;
  return link_x_coord + 16 > x - 2 && link_x_coord < x + 18 && link_y_coord + 24 > y - 2 && link_y_coord + 8 < y + 18;
}

static void CutAgain(void) {
  for (int i = 0; i < s_place->cut_count; i++) {
    uint16 *cell = &dung_bg2[s_place->cut_pos[i] >> 1];
    s_whole_word[i] = *cell;
    s_cut_waits[i] = *cell != s_place->cut_word[i];
    *cell = s_place->cut_word[i];
  }
}

static bool GrowBack(void) {
  bool waits = false;
  for (int i = 0; i < s_place->cut_count; i++) {
    if (!s_cut_waits[i]) continue;
    if (Now() < BackAt() || PlayerStandsOn(s_place->cut_pos[i])) { waits = true; continue; }
    dung_bg2[s_place->cut_pos[i] >> 1] = s_whole_word[i];
    s_cut_waits[i] = false;
  }
  return waits;
}

void Fluid_NoteArrival(uint16 place) {
  s_place = Fluid_LeftPlace(place);
  memset(s_back, 0, sizeof(s_back));
  if (s_place == NULL) return;
  s_arrived_at = Now();
  s_ends_at = BackAt();
  CutAgain();
}

void Fluid_ReturnFrame(void) {
  if (s_place == NULL || !Fluid_OutdoorsInPlay() || submodule_index != 0) return;
  bool waits = GrowBack();
  for (int k = 0; k < kFluid_Sprites; k++) waits |= s_back[k].step > kStep_Free && sprite_state[k] != 0;
  if (waits || Now() < s_ends_at) return;
  s_place->known = false;
  s_place = NULL;
}
