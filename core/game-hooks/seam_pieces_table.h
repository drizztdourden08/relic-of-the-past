/* @layer core-game-hooks @kind native */
// Which pieces finish which area at its border (seam_pieces.h). A place the game has changed keeps its own tile.
#ifndef GAME_HOOKS_SEAM_PIECES_TABLE_H
#define GAME_HOOKS_SEAM_PIECES_TABLE_H

#include "seam_pieces_cliffs.h"
#include "seam_pieces_foot.h"
#include "seam_pieces_land.h"
#include "seam_pieces_ledge.h"
#include "seam_pieces_mountain.h"
#include "seam_pieces_skull.h"
#include "seam_pieces_woods.h"

typedef struct SeamArea {
  uint8 area;
  uint16 count, run_count;
  const SeamPiece *pieces;
  const SeamRun *runs;
} SeamArea;

static const SeamArea kSeamAreas[] = {
  {0x00, countof(kPieces00), 0, kPieces00, NULL},
  {0x02, countof(kPieces02), 0, kPieces02, NULL},
  {0x03, 0, countof(kRuns03), NULL, kRuns03},
  {0x05, 0, countof(kRuns05), NULL, kRuns05},
  {0x07, 0, countof(kRuns07), NULL, kRuns07},
  {0x0a, countof(kPieces0A), 0, kPieces0A, NULL},
  {0x0f, countof(kPieces0F), 0, kPieces0F, NULL},
  {0x10, countof(kPieces10), 0, kPieces10, NULL},
  {0x13, countof(kPieces13), 0, kPieces13, NULL},
  {0x14, countof(kPieces14), 0, kPieces14, NULL},
  {0x15, countof(kPieces15), 0, kPieces15, NULL},
  {0x16, countof(kPieces16), 0, kPieces16, NULL},
  {0x17, countof(kPieces17), 0, kPieces17, NULL},
  {0x18, countof(kPieces18), 0, kPieces18, NULL},
  {0x1a, countof(kPieces1A), 0, kPieces1A, NULL},
  {0x1b, countof(kPieces1B), 0, kPieces1B, NULL},
  {0x1d, countof(kPieces1D), 0, kPieces1D, NULL},
  {0x1e, countof(kPieces1E), 0, kPieces1E, NULL},
  {0x22, countof(kPieces22), 0, kPieces22, NULL},
  {0x25, countof(kPieces25), 0, kPieces25, NULL},
  {0x28, countof(kPieces28), 0, kPieces28, NULL},
  {0x29, countof(kPieces29), 0, kPieces29, NULL},
  {0x2e, countof(kPieces2E), 0, kPieces2E, NULL},
  {0x2f, countof(kPieces2F), 0, kPieces2F, NULL},
  {0x32, countof(kPieces32), 0, kPieces32, NULL},
  {0x34, countof(kPieces34), 0, kPieces34, NULL},
  {0x35, countof(kPieces35), 0, kPieces35, NULL},
  {0x3a, countof(kPieces3A), 0, kPieces3A, NULL},
  {0x3c, countof(kPieces3C), 0, kPieces3C, NULL},
  {0x40, countof(kPieces40), 0, kPieces40, NULL},
  {0x42, countof(kPieces02), 0, kPieces02, NULL},
  {0x43, 0, countof(kRuns43), NULL, kRuns43},
  {0x45, 0, countof(kRuns45), NULL, kRuns45},
  {0x47, 0, countof(kRuns47), NULL, kRuns47},
  {0x4a, countof(kPieces4A), 0, kPieces4A, NULL},
  {0x4f, countof(kPieces4F), 0, kPieces4F, NULL},
  {0x50, countof(kPieces10), 0, kPieces10, NULL},
  {0x53, countof(kPieces13), 0, kPieces13, NULL},
  {0x54, countof(kPieces14), 0, kPieces14, NULL},
  {0x55, countof(kPieces15), 0, kPieces15, NULL},
  {0x56, countof(kPieces16), 0, kPieces16, NULL},
  {0x57, countof(kPieces17), 0, kPieces17, NULL},
  {0x58, countof(kPieces18), 0, kPieces18, NULL},
  {0x5a, countof(kPieces1A), 0, kPieces1A, NULL},
  {0x5d, countof(kPieces1D), 0, kPieces1D, NULL},
  {0x5e, countof(kPieces5E), 0, kPieces5E, NULL},
  {0x62, countof(kPieces22), 0, kPieces22, NULL},
  {0x65, countof(kPieces25), 0, kPieces25, NULL},
  {0x68, countof(kPieces68), 0, kPieces68, NULL},
  {0x69, countof(kPieces69), 0, kPieces69, NULL},
  {0x6e, countof(kPieces2E), 0, kPieces2E, NULL},
  {0x6f, countof(kPieces2F), 0, kPieces2F, NULL},
  {0x74, countof(kPieces74), 0, kPieces74, NULL},
  {0x75, countof(kPieces35), 0, kPieces35, NULL},
  {0x7a, countof(kPieces7A), 0, kPieces7A, NULL},
  {0x7c, countof(kPieces3C), 0, kPieces3C, NULL},
};

#endif  // GAME_HOOKS_SEAM_PIECES_TABLE_H
