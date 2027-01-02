/* @layer core-game-hooks @kind native */
// The way back into a place that is still in the picture. The game has put everything to its starting place, as
// it always does. What had not walked home goes on from where the player saw it, and turns to him when he comes near.
// A killed enemy the game brings back comes out of a cloud at its place. Nothing comes back on or right beside the player: it waits
// until he has gone on. None of it counts, hits or drops before a change there and back would have ended in the
// original, so nothing is quicker to win than it was.
//
// The sleeping copy beside the player runs the same way to its end, so a place he looks at long enough and the one
// he then comes back to are the same.
#include "../game_hooks_internal.h"
#include "src/sprite.h"
#include "src/tile_detect.h"
#include "fluid_state.h"

enum {
  kCloudCovers = 12,
  kPuffCovers = 8,
  kLeastWait = kCloudCovers + kPuffCovers,
  kStateAlive = 9,
  kStateSpawning = 8,
  kNearPlayer = 36,
  kInSight = 96,
  kDropFades = 80,
  kNobody = 0xffff,
};

typedef enum { kStep_Unseen,
               kStep_Free,
               kStep_Walking,
               kStep_Away,
               kStep_Coming } ReturnStep;

typedef struct {
  uint8 step, ignores;  // |ignores|: the sprite's own mark that nothing thrown hits it
  uint16 block, home_x, home_y;
  int smoke;
} Returning;

static Returning s_back[kFluid_Sprites];
static FluidLeftPlace *s_place;
static uint32 s_entered_at, s_arrived_at;  // the player changed the place, and he had walked in
static bool s_drawing, s_from_neighbour;

static uint32 Now(void) { return Fluid_ShownFrames(); }

static uint32 BackAt(void) { return (uint32)FluidMax((int)(s_arrived_at + kLeastWait), (int)(s_place->left_at + kFluid_TwoCrossings)); }

static bool IsHere(void) { return s_place != NULL && s_place->place == Fluid_PlaceNow(); }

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
  *r = (Returning){.step = kStep_Free, .block = Fluid_BlockOf(k), .ignores = sprite_ignore_projectile[k], .smoke = kSmoke_None};
  if (s_from_neighbour || r->block == kNobody || Fluid_IsThing(sprite_type[k]) || !WasThere(r->block)) return;
  const FluidLeftSprite *kept = Kept(r->block);
  int x = 0, y = 0;
  if (kept != NULL && Fluid_WalkHome(kept, (int)(s_entered_at - s_place->left_at), &x, &y)) return;
  r->home_x = Sprite_GetX(k), r->home_y = Sprite_GetY(k);
  r->step = kept != NULL && kept->type == sprite_type[k] ? kStep_Walking : kStep_Away;
  if (r->step == kStep_Away) return;
  Sprite_SetX(k, (uint16)x), Sprite_SetY(k, (uint16)y);
  sprite_health[k] = kept->health;
  sprite_D[k] = kept->facing, sprite_head_dir[k] = kept->head_dir;
  if (player_is_indoors) r->step = kStep_Free;  // the walls of a room stand between it and its place
}

static bool SeesPlayer(int k) {
  return abs((int16)(link_x_coord - Sprite_GetX(k))) < kInSight && abs((int16)(link_y_coord + 8 - Sprite_GetY(k))) < kInSight;
}

// The way home is a straight line, and a statue or a wall can lie on it. There it goes on.
static bool StandsOnGround(int k) {
  for (int i = 0; i < 4; i++) {
    const uint8 kind = Overworld_GetTileAttributeAtLocation((uint16)(Sprite_GetX(k) + (i & 1 ? 12 : 4)) >> 3, (uint16)(Sprite_GetY(k) + (i & 2 ? 14 : 6)));
    if (kind >= 1 && kind <= 3) return false;
  }
  return true;
}

// The same way home as in the sleeping copy, a pixel a frame. Its own code moves its legs and can be hurt.
static void WalkOn(int k, Returning *r) {
  const int x = Sprite_GetX(k), y = Sprite_GetY(k), way_x = r->home_x - x, way_y = r->home_y - y;
  if (sprite_state[k] != kStateAlive || sprite_hit_timer[k] || (SeesPlayer(k) && StandsOnGround(k)) || (way_x == 0 && way_y == 0)) {
    r->step = kStep_Free;
    return;
  }
  sprite_D[k] = sprite_head_dir[k] = abs(way_x) > abs(way_y) ? way_x < 0 : 2 + (way_y < 0);
  Sprite_SetX(k, (uint16)(x + clampi(way_x, -1, 1))), Sprite_SetY(k, (uint16)(y + clampi(way_y, -1, 1)));
}

static bool PlayerIsAt(const Returning *r) {
  return abs((int16)(link_x_coord - r->home_x)) < kNearPlayer && abs((int16)(link_y_coord + 8 - r->home_y)) < kNearPlayer;
}

// True once it stands there again. A player who has stepped to its place meanwhile sees an empty cloud.
static bool Come(int k, Returning *r) {
  if (r->step == kStep_Away) {
    if (Now() + kCloudCovers < BackAt() || PlayerIsAt(r)) return false;
    FluidBody body = BodyOf(k, true);
    r->smoke = Fluid_Puff(kSmoke_Back, sprite_floor[k], &body);
    r->step = kStep_Coming;
    return false;
  }
  if (Now() < BackAt() || !Smoke_Covers(r->smoke)) return false;
  r->step = PlayerIsAt(r) ? kStep_Away : kStep_Free;
  return r->step == kStep_Free;
}

bool GameHook_FluidWaits(int k) {
  if (!IsHere() || s_drawing || Fluid_IsHidden() || sprite_state[k] < kStateSpawning) return false;
  Returning *r = &s_back[k];
  if (r->step == kStep_Unseen || r->block != Fluid_BlockOf(k)) Begin(k);
  if (r->step <= kStep_Walking) return false;
  sprite_ignore_projectile[k] = 1;
  if (Fluid_IsWalkingIn() || !Come(k, r)) return true;
  sprite_ignore_projectile[k] = r->ignores;
  return false;
}

bool Fluid_IsAway(int k) { return IsHere() && s_back[k].block == Fluid_BlockOf(k) && s_back[k].step >= kStep_Away; }

// What still lay on the ground and faded when the player came back is gone at once in the original. It goes softly.
static void PuffDrops(void) {
  if (Now() - s_place->left_at >= kDropFades) return;
  for (int i = 0; i < s_place->drop_count; i++) {
    FluidBody body = {.x = (uint16)(s_place->drop_x[i] + 8), .y = (uint16)(s_place->drop_y[i] + 16), .width = 8, .height = 12};
    Fluid_Puff(kSmoke_Grow, 0, &body);
  }
}

// In the original a drop is out of the picture after the change, and gone with it. In sight of the player it blinks
// out in the sleeping copy (fluid_sleep.c), so the place he comes into does not keep it as well.
static void LeaveDrops(void) {
  for (int k = 0; k < kFluid_Sprites; k++)
    if (Fluid_IsPassingDrop(k)) sprite_state[k] = 0;
}

// The game loads what has its place near the camera. One that is seen on its way from farther off is loaded as well.
static void LoadFarOnes(void) {
  for (int i = 0; i < s_place->count; i++) {
    const FluidLeftSprite *s = &s_place->sprites[i];
    int x, y;
    if (!Fluid_IsThing(s->type) && !Fluid_WalkHome(s, (int)(Now() - s_place->left_at), &x, &y))
      Sprite_Overworld_ProximityMotivatedLoad(s->home_x, s->home_y);
  }
}

static void Forget(void) {
  s_place->known = false;
  s_place = NULL;
}

void Fluid_NoteArrival(void) {
  Smoke_Clear();
  LeaveDrops();
  memset(s_back, 0, sizeof(s_back));
  Fluid_NoteWholeGround();
  s_place = Fluid_LeftPlace(Fluid_PlaceNow());
  if (s_place == NULL) return;
  s_from_neighbour = s_place->next_room != 0 && s_place->next_room == Fluid_PlaceBefore();
  if (s_from_neighbour) {
    // The native load creates new slots. Match the room spawn number and type
    // so a survivor resumes from the same place shown by the idle copy.
    for (int k = 0; k < kFluid_Sprites; k++) {
      if (sprite_state[k] != kStateAlive || Fluid_IsThing(sprite_type[k])) continue;
      const FluidLeftSprite *kept = Kept(Fluid_BlockOf(k));
      if (!kept || kept->type != sprite_type[k]) continue;
      Sprite_SetX(k, kept->x), Sprite_SetY(k, kept->y);
      sprite_health[k] = kept->health;
      sprite_D[k] = kept->facing, sprite_head_dir[k] = kept->head_dir;
      sprite_graphics[k] = kept->pose;
      sprite_z[k] = kept->height, sprite_z_vel[k] = kept->z_vel;
    }
  }
  s_entered_at = s_arrived_at = Now();
  if (Now() >= s_place->settles_at + kCloudCovers) {
    Forget();
    return;
  }
  if (!player_is_indoors) LoadFarOnes();
  Fluid_RefreshCuts(s_place);
  Fluid_RegrowBegin(s_place, true);
  PuffDrops();
}

void Fluid_ReturnFrame(void) {
  Fluid_WatchGround();
  if (!IsHere() || submodule_index != 0) return;
  if (Fluid_IsWalkingIn()) {
    s_arrived_at = Now();
    return;
  }
  bool waits = Fluid_RegrowFrame(s_place);
  for (int k = 0; k < kFluid_Sprites; k++) {
    if (s_back[k].step == kStep_Walking && s_back[k].block == Fluid_BlockOf(k)) WalkOn(k, &s_back[k]);
    waits |= s_back[k].step > kStep_Free && sprite_state[k] != 0;
  }
  if (!waits && Now() >= BackAt()) Forget();
}

// In the sleeping copy the enemies walk home first. Then the place is loaded once more, as the game would do it for a
// player who comes back, and what was killed comes out of its cloud.
void Fluid_SleepBegin(uint16 place) {
  s_place = NULL;
  FluidLeftPlace *p = Fluid_LeftPlace(place);
  if (p != NULL) Fluid_RegrowBegin(p, false);
}

static void LoadAgain(FluidLeftPlace *p) {
  Sprite_ReloadAll_Overworld();
  memset(s_back, 0, sizeof(s_back));
  s_place = p;
  s_from_neighbour = false;
  s_entered_at = s_arrived_at = Now();
}

// A room is not loaded again: its dead stay dead for a while, and its traps go on turning.
bool Fluid_SleepFrame(void) {
  FluidLeftPlace *p = Fluid_LeftPlace(Fluid_PlaceNow());
  if (p == NULL) return false;
  Fluid_RegrowFrame(p);
  if (!player_is_indoors && s_place == NULL && Now() >= p->settles_at) LoadAgain(p);
  return s_place == NULL;
}

void Fluid_ReturnForget(void) {
  s_place = NULL;
  memset(s_back, 0, sizeof(s_back));
  Smoke_Clear();
}
