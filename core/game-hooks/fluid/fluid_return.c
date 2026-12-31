/* @layer core-game-hooks @kind native */
// The way back into a place that is still in the picture. The game has put everything to its starting place, as
// it always does. What had not walked home vanishes in a cloud where it stands and comes out of one at its place.
// A killed enemy comes back the same way. Nothing comes back on or right beside the player: it waits until he has
// gone on. None of it counts, hits or drops before a change there and back would have ended in the original, so
// nothing is quicker to win than it was.
#include "../game_hooks_internal.h"
#include "src/sprite.h"
#include "fluid_state.h"

enum { kTwoCrossings = 103,
       kCloudCovers = 12,
       kPuffCovers = 8,
       kLeastWait = kCloudCovers + kPuffCovers,
       kStateAlive = 9,
       kStateSpawning = 8,
       kNearPlayer = 36,
       kDropFades = 80 };

typedef enum { kStep_Unseen,
               kStep_Free,
               kStep_Vanishing,
               kStep_Away,
               kStep_Coming } ReturnStep;

typedef struct {
  uint8 step, ignores;  // |ignores|: the sprite's own mark that nothing thrown hits it
  uint16 block, home_x, home_y;
  uint32 back_at;
  int smoke;
} Returning;

static Returning s_back[kFluid_Sprites];
static FluidLeftPlace *s_place;
static uint32 s_arrived_at;
static bool s_drawing;

static uint32 Now(void) { return Fluid_ShownFrames(); }

static uint32 BackAt(void) { return (uint32)FluidMax((int)(s_arrived_at + kLeastWait), (int)(s_place->left_at + kTwoCrossings)); }

static bool IsHere(void) { return s_place != NULL && !player_is_indoors && s_place->place == Fluid_PlaceNow(); }

static const FluidLeftSprite *Kept(uint16 block) {
  for (int i = 0; i < s_place->count; i++)
    if (s_place->sprites[i].block == block) return &s_place->sprites[i];
  return NULL;
}

static bool WasThere(uint16 block) { return s_place->was_there[block >> 3] & (0x80 >> (block & 7)); }

// Drawn where it stands, without a will of its own.
static void DrawStill(int k) {
  uint8 frozen = flag_unk1;
  flag_unk1 = 1;
  s_drawing = true;
  Sprite_ExecuteSingle(k);
  s_drawing = false;
  flag_unk1 = frozen;
}

static FluidBody BodyOf(int k, bool hide) {
  if (sprite_state[k] < kStateAlive) return Fluid_UsualBody(Sprite_GetX(k), Sprite_GetY(k));
  DrawStill(k);
  return Fluid_DrawnBody(k, hide);
}

static void Begin(int k) {
  Returning *r = &s_back[k];
  *r = (Returning){.step = kStep_Free, .block = sprite_N_word[k], .ignores = sprite_ignore_projectile[k]};
  if (r->block >= kFluid_OutdoorBlocks || !WasThere(r->block)) return;
  const FluidLeftSprite *kept = Kept(r->block);
  int x = 0, y = 0, home_x, home_y;
  if (kept != NULL && Fluid_WalkHome(kept, (int)(s_arrived_at - s_place->left_at), &x, &y)) return;
  Fluid_HomeOf(r->block, &home_x, &home_y);
  r->home_x = (uint16)home_x, r->home_y = (uint16)home_y;
  r->back_at = BackAt();
  r->step = kept != NULL ? kStep_Vanishing : kStep_Away;
  r->smoke = kSmoke_None;
  if (kept == NULL) return;
  Sprite_SetX(k, (uint16)x), Sprite_SetY(k, (uint16)y);
}

static void GoHome(int k, Returning *r) {
  r->step = kStep_Away;
  Sprite_SetX(k, r->home_x), Sprite_SetY(k, r->home_y);
}

static void Vanish(int k, Returning *r) {
  FluidBody body = BodyOf(k, false);
  if (r->smoke == kSmoke_None) {
    r->smoke = Fluid_Puff(kSmoke_Gone, sprite_floor[k], &body);
    if (r->smoke == kSmoke_None) GoHome(k, r);
    return;
  }
  if (Smoke_Covers(r->smoke)) GoHome(k, r);
}

static bool PlayerIsAt(const Returning *r) {
  return abs((int16)(link_x_coord - r->home_x)) < kNearPlayer && abs((int16)(link_y_coord + 8 - r->home_y)) < kNearPlayer;
}

// True once it stands there again. A player who has stepped to its place meanwhile sees an empty cloud.
static bool Come(int k, Returning *r) {
  if (r->step == kStep_Away) {
    if (Now() + kCloudCovers < r->back_at || PlayerIsAt(r)) return false;
    FluidBody body = BodyOf(k, true);
    r->smoke = Fluid_Puff(kSmoke_Back, sprite_floor[k], &body);
    r->step = kStep_Coming;
    return false;
  }
  if (Now() < r->back_at || !Smoke_Covers(r->smoke)) return false;
  r->step = PlayerIsAt(r) ? kStep_Away : kStep_Free;
  return r->step == kStep_Free;
}

bool GameHook_FluidWaits(int k) {
  if (!IsHere() || s_drawing || Fluid_IsHidden() || sprite_state[k] < kStateSpawning) return false;
  Returning *r = &s_back[k];
  if (r->step == kStep_Unseen || r->block != sprite_N_word[k]) Begin(k);
  if (r->step == kStep_Free) return false;
  sprite_ignore_projectile[k] = 1;
  if (r->step == kStep_Vanishing) {
    Vanish(k, r);
    return true;
  }
  if (!Come(k, r)) return true;
  sprite_ignore_projectile[k] = r->ignores;
  return false;
}

bool Fluid_IsAway(int k) { return IsHere() && s_back[k].block == sprite_N_word[k] && s_back[k].step >= kStep_Away; }

// What still lay on the ground and faded when the player came back is gone at once in the original. It goes softly.
static void PuffDrops(void) {
  if (Now() - s_place->left_at >= kDropFades) return;
  for (int i = 0; i < s_place->drop_count; i++) {
    FluidBody body = {.x = (uint16)(s_place->drop_x[i] + 8), .y = (uint16)(s_place->drop_y[i] + 16), .width = 8, .height = 12};
    Fluid_Puff(kSmoke_Grow, 0, &body);
  }
}

void Fluid_NoteArrival(uint16 place) {
  Smoke_Clear();
  s_place = Fluid_LeftPlace(place);
  memset(s_back, 0, sizeof(s_back));
  if (s_place == NULL) return;
  s_arrived_at = Now();
  Fluid_CutAgain(s_place);
  PuffDrops();
}

void Fluid_ReturnFrame(void) {
  if (!IsHere() || !Fluid_OutdoorsInPlay() || submodule_index != 0) return;
  bool waits = Fluid_RegrowFrame(s_place, BackAt());
  for (int k = 0; k < kFluid_Sprites; k++) waits |= s_back[k].step > kStep_Free && sprite_state[k] != 0;
  if (waits || Now() < BackAt()) return;
  s_place->known = false;
  s_place = NULL;
}
