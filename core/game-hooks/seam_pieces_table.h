/* @layer core-game-hooks @kind native */
// Which pieces finish which area at its border (seam_pieces.h). A place the game has changed keeps its own tile.
#ifndef GAME_HOOKS_SEAM_PIECES_TABLE_H
#define GAME_HOOKS_SEAM_PIECES_TABLE_H

#include "seam_pieces_desert.h"
#include "seam_pieces_land.h"
#include "seam_pieces_skull.h"
#include "seam_pieces_woods.h"

typedef struct SeamArea {
  uint8 area;
  uint16 count;
  const SeamPiece *pieces;
} SeamArea;

#define PIECES(list) countof(list), list
static const SeamArea kSeamAreas[] = {
  {0x00, PIECES(kPieces00)},
  {0x03, PIECES(kPieces03)},
  {0x0a, PIECES(kPieces0A)},
  {0x10, PIECES(kPieces10)},
  {0x16, PIECES(kPieces16)},
  {0x17, PIECES(kPieces17)},
  {0x18, PIECES(kPieces18)},
  {0x22, PIECES(kPieces22)},
  {0x28, PIECES(kPieces28)},
  {0x29, PIECES(kPieces29)},
  {0x30, PIECES(kPieces30)},
  {0x32, PIECES(kPieces32)},
  {0x34, PIECES(kPieces34)},
  {0x3a, PIECES(kPieces3A)},
  {0x40, PIECES(kPieces40)},
  {0x43, PIECES(kPieces43)},
  {0x4a, PIECES(kPieces0A)},
  {0x50, PIECES(kPieces10)},
  {0x56, PIECES(kPieces16)},
  {0x57, PIECES(kPieces17)},
  {0x58, PIECES(kPieces18)},
  {0x62, PIECES(kPieces22)},
  {0x68, PIECES(kPieces68)},
  {0x69, PIECES(kPieces69)},
  {0x70, PIECES(kPieces70)},
  {0x72, PIECES(kPieces72)},
  {0x74, PIECES(kPieces74)},
  {0x7a, PIECES(kPieces3A)},
};
#undef PIECES

#endif  // GAME_HOOKS_SEAM_PIECES_TABLE_H
