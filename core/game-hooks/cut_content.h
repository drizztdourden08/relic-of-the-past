/* @layer core-game-hooks @kind native */
// The cut content options: parts the cartridge holds but never shows, or that only the Japanese
// game shows. One gate bit each, in the WRAM gate word kRam_Features4.
#ifndef CUT_CONTENT_H
#define CUT_CONTENT_H

#include "src/types.h"

// The bits below 21 are listed in features.h, flute_dig_spot.h and minigames/seed_tables.h (20 is free,
// 30 and 31 are the sprite packs). GameHook_ParityMask strips every bit here under Vanilla Safe,
// so with the option off or Vanilla Safe on each hook below hands back what the vendored code gave it.
enum {
  kCutContent_SkullStatue = 1u << 21,         // the big skull of Skull Woods (cut_skull_statue.c)
  kCutContent_QuarterMagic = 1u << 22,        // the powder in the Pyramid's pond (cut_quarter_magic.c)
  kCutContent_DuckWingFrame = 1u << 23,       // the flute duck's skipped picture (cut_duck_wing.c)
  kCutContent_BullyFriendSad = 1u << 24,      // the sad faces of the bully's friend (cut_bully_friend.c)
  kCutContent_SoldierHelmets = 1u << 25,      // the horned helmet (cut_soldier_helmet.c)
  kCutContent_CannonTroopers = 1u << 26,      // the soldier with a cannon (cut_cannon_trooper.c)
  kCutContent_LargeHylianGlyphs = 1u << 27,   // the Japanese game's Hylian glyphs (cut_hylian_glyphs.c)
  kCutContent_WantedSignName = 1u << 28,      // the file name on the wanted signs (cut_wanted_sign.c)
  kCutContent_EasternSymbol = 1u << 29,       // the Japanese game's Eastern Palace symbol (cut_eastern_symbol.c)
  kCutContent_All = kCutContent_SkullStatue | kCutContent_QuarterMagic | kCutContent_DuckWingFrame | kCutContent_BullyFriendSad | kCutContent_SoldierHelmets | kCutContent_CannonTroopers | kCutContent_LargeHylianGlyphs | kCutContent_WantedSignName | kCutContent_EasternSymbol,
};

// Right after soldier |k|'s head was written to |head|: marks its OAM slot when he wears the horned
// helmet (cut_soldier_helmet.c). Call sites: sprite_main.c, Recruit_Draw, Guard_AnimateHead and
// BushSoldierCommon_Draw.
void GameHook_SoldierHelmet(int k, const OamEnt *head);

// The row of tile words OAM slot |slot| draws at |row| and |col| of its picture, flips undone:
// |vendored|, or the helmet's in a marked slot (cut_soldier_helmet.c). Call site: ppu.c,
// ppu_evaluateSprites.
const uint16 *GameHook_SoldierHelmetTile(int slot, int row, int col, const uint16 *vendored);

// Frame end: drops the marks nothing holds up any more (cut_soldier_helmet.c). Called by
// GameHook_ModuleFrameEnd.
void CutSoldierHelmet_FrameEnd(void);

// Whether the duck picture |frame| is uploaded this frame: the vendored test (|frame| not 0), or also
// the first picture while a flute duck is out (cut_duck_wing.c). Call site: nmi.c.
bool GameHook_DuckPictureWanted(uint8 frame);

// Runs the soldier half of sprite 0x6B, the Cannon Trooper (cut_cannon_trooper.c). Call site:
// sprite_main.c, Sprite_6B_CannonTrooper.
void GameHook_CannonTrooper(int k);

// The sprite the room list entry in slot |k| loads as: |type|, or the Cannon Trooper at one of his
// posts in Agahnim's Tower (cut_cannon_trooper.c). Call site: sprite.c, Dungeon_LoadSingleSprite.
uint8 GameHook_TowerPostSprite(int k, uint8 type);

// True with |out| set to the Japanese copy of background sheet |idx|, for the two Eastern Palace wall
// sheets while the pack holds them (cut_eastern_symbol.c). Call site: emscripten_io.c,
// FindInAssetArray.
bool GameHook_EasternSymbolSheet(int asset, int idx, MemBlk *out);

// Repoints the entry the bully's friend |k| just drew at a sad picture, while he is kicked
// (cut_bully_friend.c). Call site: sprite_main.c, Sprite_PinkBall.
void GameHook_BullyFriendFace(int k);

// Quarter magic (cut_quarter_magic.c). The fairy's answer to the powder in the pond of the Pyramid and
// the gift itself, called by wish_pond_visit.c at ai states 6 and 9. True means she has answered.
bool CutQuarterMagic_PondAnswer(int k);
void CutQuarterMagic_PondGift(int k);

// The pond's closing line: |vendored|, or what the gift changed (cut_quarter_magic.c). Call site:
// sprite_main.c, Sprite_WishPond3, ai state 10.
uint16 GameHook_WishPondClosingLine(int k, uint16 vendored);

// The message of the fortune teller's reading |turn|: |readings| at |slots|, with one more reading
// while Link is at a half (cut_quarter_magic.c). Call site: sprite_main.c,
// FortuneTeller_PerformPseudoScience.
uint16 GameHook_FortuneReading(const uint8 *slots, int turn, const uint8 *readings);

// Whether the magic bat stays away: |vendored|, and always at a quarter (cut_quarter_magic.c). Call
// site: sprite_main.c, the bat's wait for the powder.
bool GameHook_BatVisitTaken(bool vendored);

// The two costs that are not a quarter at the third level, the lamp's and the cape's: the value they
// were given, or the true quarter (cut_quarter_magic.c). Called by GameHook_MagicCost and
// GameHook_CapeDrainRate.
uint8 CutQuarterMagic_Cost(uint8 item, uint8 cost);
uint8 CutQuarterMagic_CapeFrames(uint8 frames);

// Frame end: keeps the digit of the magic meter's label in step with the level (cut_quarter_magic.c).
// Called by GameHook_ModuleFrameEnd.
void CutQuarterMagic_FrameEnd(void);

// The loaded message's new end, after the options that change a loaded text (cut_text_load.c). Call
// site: messaging.c, Text_LoadCharacterBuffer.
uint8 *GameHook_CutContentText(uint8 *end);

// The commands those options write, as messaging.c numbers them, and the byte that spells one
// (a line start, the scroll or the wait for a button) in the loaded blob's encoding (cut_text_load.c).
enum {
  kCutTextCmd_Scroll = 12,
  kCutTextCmd_Line1 = 13,
  kCutTextCmd_Waitkey = 23,
};
uint8 CutText_CommandByte(uint8 cmd);

// The wanted sign's caption (cut_wanted_sign.c) and the Japanese layout of a Hylian text
// (cut_hylian_glyphs.c): each takes the loaded text's end and returns the new one.
uint8 *CutWantedSign_Caption(uint8 *end);
uint8 *CutHylian_Layout(uint8 *end);

// The large glyph that stands for letter |c| of a Hylian text and the font to take it from, or -1
// (cut_hylian_glyphs.c). Asked by GameHook_DialogWideGlyph.
int CutHylian_Glyph(int c, MemBlk *font);

// Draws the skull statues of the room being loaded (cut_skull_statue.c). Call site: dungeon.c,
// Dungeon_LoadRoom.
void GameHook_SkullStatues(void);

#endif  // CUT_CONTENT_H
