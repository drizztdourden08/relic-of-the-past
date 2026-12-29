/* @layer core-game-hooks @kind native */
/**
 * The second cartridge's own ending, shared between its files.
 *
 * After the last boss of the extra dungeon the cartridge plays eighteen scenes of its own (nine
 * places, then nine bosses) before the staff roll. Its credits module counts them as submodules
 * 0x28 to 0x4B, two per scene: the even one loads the scene, the odd one plays it (its routine
 * table at 0x081709AC). Every number of a scene comes from the asset record the extraction reads
 * out of the ROM; nothing is kept between frames but the engine's own counters.
 */
#ifndef ZELDA3_GBA_ENDING_INTERNAL_H_
#define ZELDA3_GBA_ENDING_INTERNAL_H_

#include "gba_alttp_internal.h"
#include "src/sprite.h"
#include "src/variables.h"

enum {
  kEndingFirstSubmodule = 0x28,
  kEndingScenes = 18,
  kEndingOverworldScenes = 9,
  kEndingSceneWords = 40,
  kEndingCreditsModule = 0x1a,
  kEndingStaffRoll = 32,
  // The cartridge shows 240 by 160 pixels. The port shows the same view in the middle of its own.
  kEndingViewX = 8,
  kEndingViewY = 32,
};

// The words of one scene in the record. The first 26 are the cartridge's own place record.
enum {
  kEw_TargetY = 26,
  kEw_TargetX,
  kEw_VelY,
  kEw_VelX,
  kEw_Duration,
  kEw_SpritePack,
  kEw_SpritePalette,
  kEw_SpriteCount,
  kEw_SpriteOffset,
  kEw_CaptionOffset,
  kEw_CaptionLength,
  kEw_FacingOffset,
  kEw_FacingCount,
};

/** One word of a scene's record. */
uint16 GbaEnding_Word(int scene, int word);

/** The bytes a scene's offset word points at. */
const uint8 *GbaEnding_Block(int scene, int offset_word);

/** The scenes are over: the staff roll that starts now is the cartridge's (gba_staff_roll.c). */
void GbaEnding_StartStaffRoll(void);

/** One step of loading an outdoor scene. True once the scene is ready to play. */
bool GbaEnding_LoadOverworld(int scene, int step);

/** Load a boss room scene. */
void GbaEnding_LoadDungeon(int scene);

/** Queue the scene's caption for the text layer. */
void GbaEnding_ShowCaption(int scene);

/** Put the scene's cast in the sprite slots. */
void GbaEnding_PrepSprites(int scene);

/** Run the scene's cast for one frame. */
void GbaEnding_RunSprites(int scene);

/** Run one sprite the way the cartridge's scripts do. */
void GbaEnding_RunSprite(int k, bool forced);

/* The cast helpers of gba_ending_cast.c, used by the two files that hold the scenes. */
void GbaEndingCast_Type(int k, uint8 type);
void GbaEndingCast_Range(int first, int last, uint8 type, uint8 defl);
void GbaEndingCast_Prep(int k);
void GbaEndingCast_PrepRange(int first, int last);
void GbaEndingCast_WakeAll(void);
void GbaEndingCast_Place(int scene);
void GbaEnding_CastOutdoors(int scene);
void GbaEnding_CastRoom(int scene);

/* The parts of gba_ending_script_events.c that one scene alone has. */
void GbaEndingScript_Start(int scene);
void GbaEndingScript_Before(int scene, int k);
void GbaEndingScript_After(int scene, int k);
void GbaEndingScript_Timed(int scene);

/* What single sprites do only in the ending: gba_ending_actors.c and gba_ending_actors_own.c. */
void GbaEndingActor_Run(int k);
void GbaEndingActor_Prep(int k);
void GbaEndingActor_Hinox(int k);
void GbaEndingActor_Lynel(int k);
void GbaEndingActor_Kiki(int k);

#endif  // ZELDA3_GBA_ENDING_INTERNAL_H_
