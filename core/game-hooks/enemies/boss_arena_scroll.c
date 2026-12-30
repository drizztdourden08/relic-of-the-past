/* @layer core-game-hooks @kind native */
// A door between two rooms of a dungeon only scrolls. The game loads no colours and no background
// characters there, because its own boss rooms share those of their dungeon. A guest brings its own, so
// they are loaded as the next room is read, when no sprite is on screen, and the dungeon's come back the
// same way when Link walks out of such a room.
#include "game_hooks_internal.h"
#include "gba_alttp.h"
#include "src/load_gfx.h"
#include "boss_arenas.h"

enum { kSubmoduleDoor = 2,
       kFirstSp0L = 0x81,
       kFirstSpMain = 0x90,
       kMainRows = 4,
       kFirstSp5L = 0xd1,
       kFirstSp6L = 0xe1,
       kSpriteColours = 7,
       kRowColours = 16,
       kFirstBlock = 0x2c00,
       kSecondBlock = 0x3000,
       kFirstBuffer = 0x6000,
       kSecondBuffer = 0x6600 };

static bool BringsShell(BossKind boss) {
  return boss == kBoss_Kholdstare || boss == kBoss_Trinexx;
}

static void Show(int first, int count) {
  memcpy(main_palette_buffer + first, aux_palette_buffer + first, count * sizeof(uint16));
}

// The palace gives its rooms sprite colours of its own. A guest needs the ones of its home.
void BossArena_SpriteColours(void) {
  Palette_Load_SpriteMain();
  Palette_Load_Sp0L();
  Palette_Load_Sp5L();
  Palette_Load_Sp6L();
  Show(kFirstSp0L, kSpriteColours);
  Show(kFirstSpMain, kMainRows * kRowColours);
  Show(kFirstSp5L, kSpriteColours);
  Show(kFirstSp6L, kSpriteColours);
}

// Only what a guest changed is copied to the screen, so every other colour stays as the scroll had it.
static void LoadColours(int shell_row) {
  overworld_palette_aux_or_main = 0;
  Palette_Load_DungeonSet();
  Palette_Load_Sp0L();
  Palette_Load_Sp5L();
  Palette_Load_Sp6L();
  GameHook_ShellPalette();
  Show(kFirstSp0L, kSpriteColours);
  Show(kFirstSp5L, kSpriteColours);
  Show(kFirstSp6L, kSpriteColours);
  if (shell_row) Show(shell_row * kRowColours, kRowColours);
  flag_update_cgram_in_nmi++;
}

static void LoadDungeonChars(void) {
  LoadBackgroundGraphics(&g_zenv.vram[kFirstBlock], aux_bg_subset_0, 4, &g_ram[kFirstBuffer]);
  LoadBackgroundGraphics(&g_zenv.vram[kSecondBlock], aux_bg_subset_1, 3, &g_ram[kSecondBuffer]);
}

void BossArena_Scroll(void) {
  if (submodule_index != kSubmoduleDoor) return;
  BossKind here = BossArena_GuestIn(dungeon_room_index), before = BossArena_GuestIn(dungeon_room_index_prev);
  if (here == kBoss_None && before == kBoss_None) return;
  if (GbaAlttp_IsBankRoom(dungeon_room_index)) {
    GbaAlttp_ApplyDungeonPalette();
    return;
  }
  uint16 shell_room = BringsShell(here) ? dungeon_room_index : BringsShell(before) ? dungeon_room_index_prev
                                                                                   : 0;
  LoadColours(shell_room ? BossArena_Of(shell_room)->free_row : 0);
  if (BringsShell(here))
    GameHook_ShellTiles();
  else if (BringsShell(before))
    LoadDungeonChars();
}
