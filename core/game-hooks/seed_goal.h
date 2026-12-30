/* @layer core-game-hooks @kind native */
// What wins the seed (seed_goal.c), and the piece of the Triforce it may ask for.
#ifndef SEED_GOAL_H
#define SEED_GOAL_H

#include "src/types.h"

// The receive id of a piece, in the free span above the prize ids (dungeon_item_ids.h). Mirror:
// packages/game-data/src/data/triforce-piece/.
#define TRIFORCE_PIECE_ID 0x90

bool SeedGoal_IsPieceId(uint8 item);
// The same against the switch the host asked for, which counts one frame later.
bool SeedGoal_IsPieceRequested(uint8 item);
void SeedGoal_AddPiece(void);

// The four tiles of the piece in the decode slot's order (seed_goal_picture.c).
const uint8 *SeedGoal_PiecePicture(void);

// The piece's number among the pictures of foreign_icon.c, past the ones the host loads.
#define FOREIGN_ICON_PIECE 16

// Whether Ganon can be hurt. |open| is the answer of the story gate; a seed with a goal of its own also
// asks that his fall ends the game.
bool SeedGoal_GanonMayFall(bool open);

// Five bytes for the host: pieces held, bosses beaten, the conditions that are met (one bit each in the
// order of the setting), then the counter, how much is there and how much is asked, both 0 without one.
enum { kGoalStateSize = 5 };
void SeedGoal_FillState(uint8 *out);

void SeedGoal_FrameEnd(void);

#endif  // SEED_GOAL_H
