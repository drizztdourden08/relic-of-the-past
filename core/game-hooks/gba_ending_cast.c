/* @layer core-game-hooks @kind native */
#include "gba_ending_internal.h"

#include "src/sprite_main.h"

/**
 * The cast of each scene of the cartridge's ending.
 *
 * Each scene has a routine on the cartridge that empties the sprite slots, gives some of them a
 * type with that type's properties, places them from the scene's position lists (0x080B9454
 * outdoors, 0x080B9584 in a room) and sets a few fields by hand. The routines are named below by
 * their address. Types, slots and field values are the cartridge's; the positions and the facing
 * list of the ninth scene come from the record.
 */

enum {
  kNoHit = 0x80,
  kActive = 9,
  kRoomBossBeaten = 0x8000,
};

void GbaEndingCast_Type(int k, uint8 type) {
  sprite_type[k] = type;
  SpritePrep_LoadProperties(k);
}

void GbaEndingCast_Range(int first, int last, uint8 type, uint8 defl) {
  for (int k = last; k >= first; k--) {
    GbaEndingCast_Type(k, type);
    sprite_defl_bits[k] |= defl;
  }
}

// The type's own start routine. The cartridge calls it bare; the engine only offers it together
// with the property load and the step to the active state, so both are undone around it. A boss
// starts here even in a room it was beaten in: the cartridge skips that test (0x080ED830).
void GbaEndingCast_Prep(int k) {
  uint8 defl = sprite_defl_bits[k] & kNoHit, state = sprite_state[k];
  uint16 room = dung_savegame_state_bits;
  dung_savegame_state_bits &= ~kRoomBossBeaten;
  sprite_state[k] = kActive - 1;
  SpriteModule_Initialize(k);
  dung_savegame_state_bits = room;
  GbaEndingActor_Prep(k);
  sprite_defl_bits[k] |= defl;
  if (sprite_state[k] == kActive)
    sprite_state[k] = state;
}

void GbaEndingCast_PrepRange(int first, int last) {
  for (int k = last; k >= first; k--)
    GbaEndingCast_Prep(k);
}

void GbaEndingCast_WakeAll(void) {
  for (int k = 15; k >= 0; k--)
    if (sprite_type[k])
      sprite_state[k] = kActive;
}

void GbaEndingCast_Place(int scene) {
  sprcoll_x_size = sprcoll_y_size = 0xffff;
  const uint8 *at = GbaEnding_Block(scene, kEw_SpriteOffset);
  uint16 base_x, base_y;
  if (scene < kEndingOverworldScenes) {
    base_x = swap16(overworld_area_index << 1) & 0xf00;
    base_y = swap16(overworld_area_index >> 2) & 0xe00;
  } else {
    base_x = (dungeon_room_index2 & 15) << 9;
    base_y = (dungeon_room_index2 >> 3 & 254) << 8;
  }
  for (int k = GbaEnding_Word(scene, kEw_SpriteCount) - 1; k >= 0; k--) {
    uint16 x = base_x + (at[k * 4] | at[k * 4 + 1] << 8);
    uint16 y = base_y + (at[k * 4 + 2] | at[k * 4 + 3] << 8);
    sprite_x_lo[k] = x, sprite_x_hi[k] = x >> 8;
    sprite_y_lo[k] = y, sprite_y_hi[k] = y >> 8;
  }
}

void GbaEnding_PrepSprites(int scene) {
  uint8 music = music_control;
  for (int k = 15; k >= 0; k--) {
    SpritePrep_ResetProperties(k);
    sprite_state[k] = sprite_type[k] = 0;
    sprite_flags5[k] = sprite_defl_bits[k] = sprite_floor[k] = 0;
  }
  memset(garnish_type, 0, 30);
  memset(overlord_type, 0, 8);
  if (scene < kEndingOverworldScenes)
    GbaEnding_CastOutdoors(scene);
  else
    GbaEnding_CastRoom(scene);
  // A boss's start routine asks for its own music; the cartridge keeps the ending's (0x080BD27C).
  music_control = music;
}
