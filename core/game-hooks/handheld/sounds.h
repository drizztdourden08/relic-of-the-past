/* @layer core-game-hooks @kind native */
// The sound options of the handheld version. Every one of them only changes what is heard: nothing here
// writes a byte the game reads, apart from the save byte of the harp.
#ifndef HANDHELD_SOUNDS_H
#define HANDHELD_SOUNDS_H

#include "src/types.h"

/** The sound to play in the place of |raw|, the write of one frame to |channel| (sound_hooks.c). 0 is silence. */
uint8 HandheldSounds_Replace(int channel, uint8 raw);

/** Adds the options' own sounds to a finished block, then makes it rough if the player wants that (gba_tones.c). */
void HandheldSounds_Mix(int16 *out, int frames, int channels);

/** Starts sound |cartridge_id| of the options' tones at |pan|. Silent without the cartridge (sound_tones.c). */
void SoundTones_Play(uint8 cartridge_id, uint8 pan);

/** Whether the player's cartridge gave sound |cartridge_id|. */
bool SoundTones_Has(uint8 cartridge_id);

/** Adds the options' tones that play. */
void SoundTones_Mix(int16 *out, int frames, int channels);

/** Plays Link's shout if |id| on |channel| is his doing (sound_voice.c). */
void SoundVoice_Hear(int channel, uint8 id);

/** Holds the finished block to the rate and the 8 bits of the handheld (sound_rough.c). */
void SoundRough_Apply(int16 *out, int frames, int channels);

/** Something Link laid down falls into a pit. Call sites: ancilla.c, the bomb and the cane block. */
void SoundPit_Falls(int k);

/** The sound of a fall that waits for a free channel, or 0. */
uint8 SoundPit_Take(void);

/** The save menu opens. Call site: DisplaySelectMenu (messaging.c). */
void SoundMenu_Opens(void);

/** The Great Fairy asks for |track|. True when her harp was heard on this file before (music_hooks.c). */
bool SoundHarp_IsHeard(uint8 track);

#endif  // HANDHELD_SOUNDS_H
