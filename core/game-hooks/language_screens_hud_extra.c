/* @layer core-game-hooks @kind native */
// A cartridge's extra HUD tiles: the 2bpp tiles it keeps in VRAM past its three HUD sheets.
//
// The German cartridge sets its BG3 tile base at VRAM 0x6000 and, after the HUD sheets, loads 96 more
// tiles from 0E:FA00 to VRAM 0x7000, BG3 tiles 0x200-0x25f. Its pause words name them for nine item
// names, for the ability, bottle, mushroom and bow texts and for the last letter of the equipment
// header. The port's BG3 tiles start at VRAM 0x7000: the HUD sheets fill tiles 0x000-0x17f, the
// dialogue text tiles fill 0x180-0x1fd (NMI_UploadBG3Text), and a tile from 0x200 on reads the BG2
// tilemap. So the set carries the block (kLangTbl_HudExtraTiles), and the extraction writes its pause
// words with tile 0x180 + n where the cartridge has 0x200 + n.
//
// While the item menu is open the block sits at the head of the dialogue text tiles. The item menu
// draws no word that names a tile there in any other set, and no message runs while it is open. A
// message that starts later clears its whole tile buffer and uploads it (Text_Initialize_initModuleStateLoop
// sets NMI_UploadBG3Text) no later than the frame that uploads its window, so no message shows these
// tiles. The block stays in VRAM after the menu closes, until that upload.
//
// Gate: kLangGfx_Pause, through LANG_PICK, the same answer that picks the set's pause words. With the
// piece off, Vanilla Safe, or a set that carries no block, the pick is NULL and VRAM is left alone.
#include "game_hooks_internal.h"

enum {
  kInterfaceModule = 14,   // Module0E_Interface
  kItemMenu = 1,           // its submodule that runs Hud_Module_Run
  kTextTilesVram = 0x7c00, // word address of BG3 tile 0x180, where NMI_UploadBG3Text puts the dialogue text tiles
  kBlockBytes = 1536,      // 96 tiles of 16 bytes, the length kLangTbl_HudExtraTiles is taken with
};

// Frame end (GameHook_ModuleFrameEnd): the module has run and the NMI uploads have not. The frame that
// opens the item menu already answers here, before its first words reach the screen. Comparing every
// frame also covers a save state loaded with the menu open and a set or gate change made under it.
void LanguageScreens_HudExtraTilesFrameEnd(void) {
  if (main_module_index != kInterfaceModule || submodule_index != kItemMenu || g_zenv.vram == NULL) return;
  const uint8 *block = LANG_PICK(uint8, kLangTbl_HudExtraTiles, NULL);
  if (block == NULL) return;
  uint8 *tiles = (uint8 *)&g_zenv.vram[kTextTilesVram];
  if (memcmp(tiles, block, kBlockBytes) != 0) memcpy(tiles, block, kBlockBytes);
}
