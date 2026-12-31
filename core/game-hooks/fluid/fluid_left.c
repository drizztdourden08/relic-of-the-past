/* @layer core-game-hooks @kind native */
// What stood where when the player left a place. The game itself forgets it at that moment. It is kept here for
// two readers: the sleeping copy, where the enemies walk home, and the way back, where the game puts everything
// to its starting place and the player shall see how.
#include "../game_hooks_internal.h"
#include "src/sprite.h"
#include "fluid_state.h"

enum { kMostPlaces = 8, kStateAlive = 9, kFramesPerPixel = 1, kFirstDrop = 0xd8, kLastDrop = 0xe6 };

static FluidLeftPlace s_places[kMostPlaces];

FluidLeftPlace *Fluid_LeftPlace(uint16 place) {
  for (int i = 0; i < kMostPlaces; i++)
    if (s_places[i].known && s_places[i].place == place) return &s_places[i];
  return NULL;
}

static FluidLeftPlace *RoomFor(uint16 place) {
  FluidLeftPlace *found = Fluid_LeftPlace(place);
  for (int i = 0; found == NULL && i < kMostPlaces; i++)
    if (!s_places[i].known) found = &s_places[i];
  if (found != NULL) return found;
  found = &s_places[0];
  for (int i = 1; i < kMostPlaces; i++)
    if (s_places[i].left_at < found->left_at) found = &s_places[i];
  return found;
}

void Fluid_HomeOf(uint16 block, int *x, int *y) {
  *x = (block << 4 & 0xf0) + ((block >> 8 & 3) << 8) + sprcoll_x_base;
  *y = (block & 0xf0) + ((block >> 10) << 8) + sprcoll_y_base;
}

static int Toward(int from, int to, int steps) {
  return from < to ? FluidMin(from + steps, to) : FluidMax(from - steps, to);
}

bool Fluid_WalkHome(const FluidLeftSprite *s, int frames, int *x, int *y) {
  int home_x, home_y;
  Fluid_HomeOf(s->block, &home_x, &home_y);
  *x = Toward(s->x, home_x, frames / kFramesPerPixel);
  *y = Toward(s->y, home_y, frames / kFramesPerPixel);
  return *x == home_x && *y == home_y;
}

bool Fluid_IsPassingDrop(int k) {
  return sprite_state[k] == kStateAlive && sprite_type[k] >= kFirstDrop && sprite_type[k] <= kLastDrop && sprite_stunned[k] != 0;
}

static void NoteSprites(FluidLeftPlace *p) {
  p->count = p->drop_count = 0;
  for (int k = 0; k < kFluid_Sprites; k++) {
    if (Fluid_IsPassingDrop(k)) p->drop_x[p->drop_count] = Sprite_GetX(k), p->drop_y[p->drop_count++] = Sprite_GetY(k);
    if (sprite_state[k] < kStateAlive || sprite_N_word[k] >= kFluid_OutdoorBlocks || Fluid_IsAway(k)) continue;
    p->sprites[p->count++] = (FluidLeftSprite){ .block = sprite_N_word[k], .x = Sprite_GetX(k), .y = Sprite_GetY(k), .type = sprite_type[k] };
  }
  memcpy(p->was_there, overworld_sprite_was_loaded, sizeof(p->was_there));
}

static void NoteCutGround(FluidLeftPlace *p) {
  p->cut_count = FluidMin(num_memorized_tiles >> 1, countof(p->cut_pos));
  for (int i = 0; i < p->cut_count; i++)
    p->cut_pos[i] = memorized_tile_addr[i], p->cut_word[i] = memorized_tile_value[i];
}

void Fluid_NoteLeaving(uint16 place) {
  FluidLeftPlace *p = RoomFor(place);
  p->known = true;
  p->place = place;
  p->left_at = Fluid_ShownFrames();
  NoteSprites(p);
  NoteCutGround(p);
}
