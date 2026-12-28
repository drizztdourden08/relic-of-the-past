/* @layer core-game-hooks @kind native */
// The horned helmet of the short-sword soldier (kCutContent_SoldierHelmets).
//
// Sprite sheet 19 holds the soldier's body and, in its first three 16x16 pictures (characters 0x80,
// 0x82, 0x84), a horned helmet seen from the front, the side and the back. The draw routine takes
// the head from another sheet (0x40, 0x42, 0x44), so the helmet is never shown. The two sets are in
// the same order, 0x40 apart, and the helmet's sheet is loaded wherever the soldier's body is.
//
// Which soldier wears it comes from where he was loaded: the room and his place in its sprite list
// indoors, the area and the map block he was placed on outdoors. A soldier with neither (one spawned
// by another sprite) is chosen by his slot. The game's random number generator is never asked, so
// its sequence, and with it everything a seed or a recording depends on, does not move. Nothing is
// stored: the same soldier gives the same answer on every frame and after every reload.
#include "game_hooks_internal.h"
#include "cut_content.h"

enum {
  kHelmetCharOffset = 0x40,
  kNoListIndex = 0xff,
  kNoMapBlock = 0xffff,
  kRoomFactor = 31,
  kAreaFactor = 131,
  kMixFactor = 0x9E3779B1u,
  kMixShift = 16,
};

static uint32 LoadedFrom(int k) {
  if (player_is_indoors)
    return (uint32)dungeon_room_index * kRoomFactor + (sprite_N[k] != kNoListIndex ? sprite_N[k] : (uint32)k);
  return (uint32)overworld_screen_index * kAreaFactor + (sprite_N_word[k] != kNoMapBlock ? sprite_N_word[k] : (uint32)k);
}

static bool WearsHelmet(int k) {
  uint32 mixed = (LoadedFrom(k) + 1) * kMixFactor;
  return ((mixed >> kMixShift) & 1) != 0;
}

// The head character of soldier |k| (sprite_main.c, Recruit_Draw): |vendored_char|, or the horned
// helmet facing the same way for the soldiers chosen above.
uint8 GameHook_SoldierHelmet(int k, uint8 vendored_char) {
  if (!(enhanced_features4 & kCutContent_SoldierHelmets) || !WearsHelmet(k)) return vendored_char;
  return vendored_char + kHelmetCharOffset;
}
