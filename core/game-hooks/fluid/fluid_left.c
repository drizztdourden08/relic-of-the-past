/* @layer core-game-hooks @kind native */
// What stood where when the player left a place. The game itself forgets it at that moment. It is kept here for
// two readers: the sleeping copy, where the enemies walk home, and the way back, where the game puts everything
// to its starting place and the player shall see how.
#include "../game_hooks_internal.h"
#include "src/assets.h"
#include "src/sprite.h"
#include "../gba_alttp.h"
#include "fluid_state.h"

enum { kMostPlaces = 8,
       kStateAlive = 9,
       kFramesPerPixel = 1,
       kFirstDrop = 0xd8,
       kLastDrop = 0xe6,
       kKeyMark = 0xe4,
       kOverlordColumn = 0xe0,
       kNobody = 0xffff };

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

static void OutdoorHome(uint16 block, int *x, int *y) {
  *x = (block << 4 & 0xf0) + ((block >> 8 & 3) << 8) + sprcoll_x_base;
  *y = (block & 0xf0) + ((block >> 10) << 8) + sprcoll_y_base;
}

// The room's own list, counted as Dungeon_LoadSprites does: overlords and the marks for keys take no number.
static bool RoomHome(uint16 room, int number, int *x, int *y) {
  const uint8 *src = GbaAlttp_GetRoomSprites(room);
  if (src == NULL) src = kDungeonSprites + kDungeonSpriteOffs[room];
  src = GameHook_ArenaSprites(room, src) + 1;
  for (int k = 0; *src != 0xff; src += 3) {
    const uint8 row = src[0], column = src[1], type = src[2];
    if (type == kKeyMark ? row == 0xfe || row == 0xfd : column >= kOverlordColumn) continue;
    if (k++ != number) continue;
    *x = ((column << 4) & 0x1ff) + ((room & 0xf) << 9), *y = ((row << 4) & 0x1ff) + ((room >> 4) << 9);
    return true;
  }
  return false;
}

uint16 Fluid_BlockOf(int k) {
  if (player_is_indoors) return sprite_N[k] < kFluid_Sprites ? sprite_N[k] : kNobody;
  return sprite_N_word[k] < kFluid_OutdoorBlocks ? sprite_N_word[k] : kNobody;
}

static int Toward(int from, int to, int steps) {
  return from < to ? FluidMin(from + steps, to) : FluidMax(from - steps, to);
}

bool Fluid_WalkHome(const FluidLeftSprite *s, int frames, int *x, int *y) {
  *x = Toward(s->x, s->home_x, frames / kFramesPerPixel);
  *y = Toward(s->y, s->home_y, frames / kFramesPerPixel);
  return *x == s->home_x && *y == s->home_y;
}

bool Fluid_IsPassingDrop(int k) {
  return sprite_state[k] == kStateAlive && sprite_type[k] >= kFirstDrop && sprite_type[k] <= kLastDrop && sprite_stunned[k] != 0;
}

bool Fluid_IsThing(int type) {
  // Antifairies, sparks, rollers, fire bars, spikes, cannons, eyes, pipes, switches, platforms and the like.
  static const uint8 kThings[][2] = {{0x14, 0x15}, {0x1c, 0x1c}, {0x1e, 0x1e}, {0x21, 0x21}, {0x33, 0x33}, {0x37, 0x38}, {0x57, 0x57}, {0x5b, 0x61}, {0x63, 0x63}, {0x66, 0x69}, {0x6c, 0x6c}, {0x72, 0x72}, {0x77, 0x77}, {0x7d, 0x80}, {0x82, 0x82}, {0x8a, 0x8a}, {0x93, 0x93}, {0x95, 0x98}, {0xa4, 0xa4}, {0xae, 0xb1}, {0xba, 0xba}, {0xbf, 0xbf}, {0xc2, 0xc2}, {0xc5, 0xc6}, {0xd1, 0xd1}, {0xd4, 0xd4}, {0xed, 0xf2}};
  for (int i = 0; i < countof(kThings); i++)
    if (type >= kThings[i][0] && type <= kThings[i][1]) return true;
  return false;
}

static int NoteSprite(FluidLeftPlace *p, int k, uint16 block) {
  int x = Sprite_GetX(k), y = Sprite_GetY(k), home_x = x, home_y = y;
  if (p->place & kFluid_RoomPlace) RoomHome(p->place & ~kFluid_RoomPlace, block, &home_x, &home_y);
  else OutdoorHome(block, &home_x, &home_y);
  p->sprites[p->count++] = (FluidLeftSprite){.block = block, .x = (uint16)x, .y = (uint16)y, .home_x = (uint16)home_x, .home_y = (uint16)home_y, .type = sprite_type[k],
      .health = sprite_health[k], .facing = sprite_D[k], .head_dir = sprite_head_dir[k], .pose = sprite_graphics[k],
      .height = sprite_z[k], .z_vel = sprite_z_vel[k]};
  return Fluid_IsThing(sprite_type[k]) ? 0 : FluidMax(abs(home_x - x), abs(home_y - y)) * kFramesPerPixel;
}

// Returns how many frames the longest way home takes.
static int NoteSprites(FluidLeftPlace *p) {
  int longest = 0;
  p->count = p->drop_count = 0;
  for (int k = 0; k < kFluid_Sprites; k++) {
    if (Fluid_IsPassingDrop(k)) p->drop_x[p->drop_count] = Sprite_GetX(k), p->drop_y[p->drop_count++] = Sprite_GetY(k);
    if (sprite_state[k] < kStateAlive || Fluid_BlockOf(k) == kNobody || Fluid_IsAway(k)) continue;
    longest = FluidMax(longest, NoteSprite(p, k, Fluid_BlockOf(k)));
  }
  if (p->place & kFluid_RoomPlace) memset(p->was_there, 0xff, sizeof(p->was_there));
  else memcpy(p->was_there, overworld_sprite_was_loaded, sizeof(p->was_there));
  return longest;
}

void Fluid_NoteLeaving(uint16 place) {
  FluidLeftPlace *p = RoomFor(place);
  p->known = true;
  p->place = place;
  p->next_room = player_is_indoors && main_module_index == MODULE_DUNGEON && submodule_index == 2 && place != Fluid_PlaceNow() ? Fluid_PlaceNow() : 0;
  p->left_at = Fluid_ShownFrames();
  p->settles_at = p->left_at + (uint32)FluidMax(NoteSprites(p), kFluid_TwoCrossings);
  Fluid_NoteCuts(p);
}

void Fluid_LeftForget(void) { memset(s_places, 0, sizeof(s_places)); }
