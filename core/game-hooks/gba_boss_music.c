/* @layer core-game-hooks @kind native */
/**
 * The music of the second cartridge's boss rooms.
 *
 * The cartridge's list of rooms that change the music on entry (0x0814CB74, read by the routine
 * at 0x0806D2A0) holds five more rooms than the base game's: the four arenas and the room of the
 * last fight. Three arenas start the boss music as in the base game, while something is alive in
 * them. In the arena of the second one the music waits for his own scene
 * (gba_boss_blind_intro.c). The room of the last fight fades the music out, and each of the four
 * who come there starts the boss music (0x08112E80).
 */
#include "gba_boss.h"

#include "gba_alttp_internal.h"
#include "src/sprite.h"
#include "src/variables.h"

enum {
  kBossMusic = 21,
  kMusicFadesOut = 0xf1,
  kLastFightRoom = 0x28a,
  kFightWon = 0x8000,
};

bool GbaAlttp_BossRoomMusic(void) {
  if (!GbaAlttp_IsBakedRoomActive())
    return false;
  uint8 arena = GbaBoss_ArenaRoom();
  if (arena != 0 && arena != kGbaBossRoomBlind && !Sprite_CheckIfScreenIsClear())
    music_control = kBossMusic;
  if (dungeon_room_index == kLastFightRoom && !(dung_savegame_state_bits & kFightWon))
    music_control = kMusicFadesOut;
  return true;
}

void GbaBoss_StartMusic(void) {
  music_control = kBossMusic;
}
