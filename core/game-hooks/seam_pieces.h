/* @layer core-game-hooks @kind native */
// The land without borders shows two areas side by side, and some of them do not go on into each other: a tree is cut
// in half, a rock wall ends in the open, a river jumps. Here an area is finished at its border from its own tiles.
//
// Only the picture changes. The map, the collision and the saves of the game stay as they are, so a piece never
// stands where one can walk, except for the moat of the Pyramid, where the game lets one walk over its backdrop.
#ifndef GAME_HOOKS_SEAM_PIECES_H
#define GAME_HOOKS_SEAM_PIECES_H

#include "src/types.h"

enum {
  kSeam_Side = 128,
  kSeam_MaxLaid = 96,
  kSeam_MaxCells = 1900,
};

typedef struct SeamPiece {
  uint16 cell, was, word, ground;
} SeamPiece;

// A row of cells, or a column of them, that shows two words in turn: |even| in the even columns (rows) of the world,
// |odd| in the others. Only for places the game never changes.
typedef struct SeamRun {
  uint16 cell;
  uint8 count, is_down;
  uint16 even, odd;
} SeamRun;

// A cell that shows another word: the cell of the area, the game's own word, the new one, and the laid tile it needs
// (an index for SeamLaid_*), or -1 where the new word is all there is to it.
typedef struct SeamCell {
  uint16 cell, was, word;
  int16 laid;
} SeamCell;

bool SeamPieces_On(void);
// Every cell of |area| that shows another word, for a map of |across| words a row. The count; the cells stay valid
// until the next call.
int SeamPieces_Find(int area, const uint16 *map, int across, int down, const SeamCell **cells);
// Puts the finished words into a map of the area for the host.
void SeamPieces_Lay(uint16 *tiles, int area);

// The tiles laid together by the last SeamPieces_Find.
uint16 SeamLaid_Word(int laid);
bool SeamLaid_IsSource(int number);
void SeamLaid_Compose(int laid, const uint16 *pictures, uint8 *out);

#endif  // GAME_HOOKS_SEAM_PIECES_H
