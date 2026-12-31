/* @layer core-game-hooks @kind native */
// A mod may ask for any song, and the chip only knows those of the bank it holds: outdoors 1 to 15, in
// dungeons and houses 16 to 31. The game loads a bank with its doors. A song of the other bank makes the
// chip read notes where there are none, so its bank is loaded first and flag_which_music_type says so. The
// game's own loading looks at that flag and puts its bank back at the next door, and a song of the game
// that begins before that brings its bank back here.
//
// The game's own songs always fit the bank it loaded, so nothing is loaded here without a mod. Under
// Vanilla Safe nothing is looked at.
#include "game_hooks_internal.h"
#include "mods/mod_hooks.h"
#include "song_banks.h"
#include "src/misc.h"

enum { kFirstOrder = 0xf0,
       kLastOutdoors = 15,
       kInBoth = 11,
       kFirstEndingModule = 25 };

static bool IsIndoorSong(uint8 song) {
  return song > kLastOutdoors;
}

uint8 GameHook_SongToPlay(uint8 ctrl) {
  if (ctrl == 0 || ctrl >= kFirstOrder || (g_wanted_gate_words[3] & kFeatures3_VanillaSafe)) return ctrl;
  uint8 song = Mods_Song(ctrl);
  if (song == kInBoth || main_module_index >= kFirstEndingModule || IsIndoorSong(song) == (flag_which_music_type != 0)) return song;
  flag_which_music_type = IsIndoorSong(song);
  if (IsIndoorSong(song))
    LoadDungeonSongs();
  else
    LoadOverworldSongs();
  return song;
}
