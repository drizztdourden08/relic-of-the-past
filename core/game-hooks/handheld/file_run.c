/* @layer core-game-hooks @kind native */
// The file select with a running Link beside the file the cursor is on. The others stand as ever, and all of
// them share the tiles the game keeps in step with its own frame. So the runner's body and head go to
// two places of video memory no picture of this screen uses.
#include "handheld.h"
#include "file_run.h"

#include "game_hooks_internal.h"
#include "src/assets.h"

#define selectfile_R16 g_ram[0xc8]

enum {
  kFiles = 3,
  kHeadTile = 0x0e,
  kBodyTile = 0x2e,
  kSpriteTiles = 0x4000,
  kRowOfTiles = 0x100,
  kRowOfSheet = 0x200,
  kSheetBase = 0x8000,
  kTwoTiles = 0x40,
  kPart_Head = 3,
  kPart_Body = 4,
  kHidden = 0xf0,
  kMirrored = 0x40,
};

static const FileRunStep kSteps[kFileRun_Steps] = {
  {0x8500, 0, 2, true},
  {0x8540, -1, 3, false},
  {0xc940, -2, 2, false},
  {0xc980, 0, 2, false},
  {0x8500, 0, 2, true},
  {0x8540, -1, 3, true},
  {0xc940, -2, 2, true},
  {0xc980, 0, 1, true},
};

const FileRunStep *FileRun_Step(int step) {
  return &kSteps[step];
}

static const FileRunStep *StepNow(void) {
  int all = 0, step = 0;
  for (int i = 0; i < kFileRun_Steps; i++) all += kSteps[i].frames;
  for (int left = frame_counter % all; left >= kSteps[step].frames; step++) left -= kSteps[step].frames;
  return &kSteps[step];
}

static void Upload(int tile, uint16 source) {
  const uint8 *from = kLinkGraphics + (source - kSheetBase);
  uint16 *to = &g_zenv.vram[kSpriteTiles + tile * 16];
  memcpy(to, from, kTwoTiles);
  memcpy(to + kRowOfTiles, from + kRowOfSheet, kTwoTiles);
}

void GameHook_FileSelectRuns(int k, OamEnt *oam) {
  if (!Handheld(kHandheld_LinkRunsInFileSelect) || k != selectfile_R16 || k >= kFiles)
    return;
  const FileRunStep *step = StepNow();
  Upload(kHeadTile, kFileRun_Head);
  Upload(kBodyTile, step->body);
  oam[kPart_Head].charnum = kHeadTile;
  oam[kPart_Body].charnum = kBodyTile;
  oam[kPart_Body].flags = (uint8)((oam[kPart_Body].flags & ~kMirrored) | (step->is_mirrored ? kMirrored : 0));
  for (int i = 0; i <= kPart_Head; i++)
    if (oam[i].y != kHidden) oam[i].y += step->bob;
}
