/* @layer core-game-hooks @kind native */
// The two bosses that are partly background: Kholdstare's ice and Trinexx's body.
//
// Both lie on the upper layer of their own room, as a picture of 10 by 8 characters. A guest brings
// that picture along: its characters go to places of the background block that no boss room uses, its
// colours to a colour row the room leaves free, and its cells to the same spot of the arena's square.
// The block is also what a door transition uploads, so the characters are put into the staging copy too.
#include "game_hooks_internal.h"
#include "src/assets.h"
#include "src/dungeon.h"
#include "src/load_gfx.h"
#include "src/misc.h"
#include "boss_arenas.h"

enum { kShellWide = 10,
       kShellHigh = 8,
       kCharBits = 0x3ff,
       kRowBits = 7 << 10,
       kRowShift = 10,
       kBlankChar = 0x1ec,
       kFirstShellChar = 0x140,
       kShellChars = 0x80,
       kBlockFirstChar = 0xc0,
       kFreeRuns = 4,
       kSheetBytes = 0x600,
       kPackedChar = 24,
       kFirstRowOfSet = 2,
       kColoursOfRow = 15,
       kColoursOfSet = 90,
       kUpperLayer = 0x1000,
       kSubmoduleWarp = 21,
       kRowCells = 64,
       kSquareCells = 32,
       kBodyColours = 0x40,
       kStaging = 0x10000 };

typedef struct Shell {
  uint8 packs[2];  // the two sheets its characters come from, 0x140 and 0x180 at home
  uint8 dx, dy;    // where it lies in the square, in 8 pixel cells
  uint8 set_row;   // its colour row at home
  uint16 picture;  // its cells in the game's object pictures
} Shell;

static const Shell kIce = {{39, 29}, 11, 8, 5, 0x1dfa};
static const Shell kBody = {{41, 22}, 11, 6, 4, 0x1e9a};

// Characters no boss room uses, with the doors shut or open.
static const struct {
  uint8 first, count;
} kFree[kFreeRuns] = {{0xcc, 14}, {0xe4, 8}, {0xf0, 12}, {0x0a, 15}};

static uint8 g_to[kShellChars];  // the place of a shell character, 0 for one the shell does not use
static uint8 g_sheets[2 * kSheetBytes];

static const Shell *ShellHere(void) {
  if (!player_is_indoors) return NULL;
  BossKind guest = BossArena_GuestIn(dungeon_room_index);
  return guest == kBoss_Kholdstare ? &kIce : guest == kBoss_Trinexx ? &kBody
                                                                    : NULL;
}

int GameHook_ShellColours(void) {
  const BossArena *arena = ShellHere() ? BossArena_Of(dungeon_room_index) : NULL;
  return arena ? arena->free_row * 16 : 0;
}

int GameHook_ShellColour(int i) {
  int own = GameHook_ShellColours();
  return (own ? own : kBodyColours) + 1 + i;
}

static uint16 PlaceAt(int nth) {
  for (int i = 0; i < kFreeRuns; i++) {
    if (nth < kFree[i].count) return (i == kFreeRuns - 1 ? 0x100 : 0) + kFree[i].first + nth;
    nth -= kFree[i].count;
  }
  return 0;
}

// Gives each character of the picture its place, in the order the picture names them.
static void ShareOut(const Shell *shell) {
  const uint16 *cells = SrcPtr(shell->picture);
  memset(g_to, 0, sizeof(g_to));
  int used = 0;
  for (int i = 0; i < kShellWide * kShellHigh; i++) {
    int at = (cells[i] & kCharBits) - kFirstShellChar;
    if ((cells[i] & kCharBits) == kBlankChar || at < 0 || at >= kShellChars || g_to[at]) continue;
    g_to[at] = ++used;
  }
}

static void PutChars(uint8 *block) {
  const Shell *shell = ShellHere();
  ShareOut(shell);
  Decomp_bg(g_sheets, shell->packs[0]);
  Decomp_bg(g_sheets + kSheetBytes, shell->packs[1]);
  for (int i = 0; i < kShellChars; i++) {
    uint16 place = g_to[i] ? PlaceAt(g_to[i] - 1) : 0;
    if (!place) continue;
    const uint8 *src = g_sheets + i * kPackedChar;
    uint8 *dst = block + (place - kBlockFirstChar) * 32;
    memcpy(dst, src, 16);
    for (int y = 0; y < 8; y++) dst[16 + y * 2] = src[16 + y], dst[17 + y * 2] = 0;
  }
}

void GameHook_ShellTiles(void) {
  if (ShellHere()) PutChars((uint8 *)&g_zenv.vram[0x2000 + kBlockFirstChar * 16]);
}

// The empty ice and the empty body do not wait for another boss, and Vitreous's pool would show a hole
// around a shell.
static void ClearUsualPicture(const Shell *guest_shell) {
  if (!GameHook_GuestIsHere()) return;
  const BossArena *arena = BossArena_Of(dungeon_room_index);
  bool has_shell = arena->usual == kBoss_Kholdstare || arena->usual == kBoss_Trinexx;
  if (!has_shell && !(arena->usual == kBoss_Vitreous && guest_shell)) return;
  uint16 *dst = &dung_bg2[kUpperLayer + arena->corner_y * 2 * kRowCells + arena->corner_x * 2];
  for (int y = 0; y < kSquareCells; y++, dst += kRowCells)
    for (int x = 0; x < kSquareCells; x++) dst[x] = kBlankChar;
}

void GameHook_ShellCells(void) {
  const Shell *shell = ShellHere();
  BossArena_Scroll();
  ClearUsualPicture(shell);
  if (!shell || dung_savegame_state_bits & 0x8000) return;
  // A warp loads no background characters, and a door is seen to in BossArena_Scroll. Falls and stairs load them.
  if (submodule_index == kSubmoduleWarp) GameHook_ShellTiles();
  const BossArena *arena = BossArena_Of(dungeon_room_index);
  const uint16 *src = SrcPtr(shell->picture);
  uint16 *dst = &dung_bg2[kUpperLayer + (arena->corner_y * 2 + shell->dy) * kRowCells + arena->corner_x * 2 + shell->dx];
  ShareOut(shell);
  for (int y = 0; y < kShellHigh; y++, dst += kRowCells) {
    for (int x = 0; x < kShellWide; x++, src++) {
      int at = (*src & kCharBits) - kFirstShellChar;
      if (at < 0 || at >= kShellChars || !g_to[at]) continue;
      dst[x] = (*src & ~(kCharBits | kRowBits)) | arena->free_row << kRowShift | PlaceAt(g_to[at] - 1);
    }
  }
}

void GameHook_ShellTilesStaged(void) {
  if (ShellHere()) PutChars(&g_ram[kStaging]);
}

void GameHook_ShellPalette(void) {
  const Shell *shell = ShellHere();
  if (!shell) return;
  const uint8 *header = kDungeonRoomHeaders + kDungeonRoomHeadersOffs[BossArena_HomeOf(shell == &kIce ? kBoss_Kholdstare : kBoss_Trinexx)->room];
  const uint16 *set = kPalette_DungBgMain + (GetDungPalInfo(header[1])->pal0 >> 1) * kColoursOfSet;
  int to = GameHook_ShellColours() + 1;
  const uint16 *from = set + (shell->set_row - kFirstRowOfSet) * kColoursOfRow;
  memcpy(aux_palette_buffer + to, from, kColoursOfRow * sizeof(uint16));
}
