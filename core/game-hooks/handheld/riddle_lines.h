/* @layer core-game-hooks @kind native */
// The texts of the lumberjack's riddles in the language that plays. The second cartridge has them in
// English only, so the language bake appends this project's own lines behind the others
// (packages/asset-extraction/src/text/data/riddle-lines).
#ifndef RIDDLE_LINES_H
#define RIDDLE_LINES_H

#include "src/types.h"

/** Lines the cartridge does not have, for a file on which he teaches nothing. */
enum {
  kRiddleLine_LastRupees,
  kRiddleLine_NoMoreRiddles,
  kRiddleLine_LastPlain,  // a seed's file: the last answer without the Rupees
};

/** The message to show for the cartridge's line |entry|: the language's own one where it has one. */
uint16 RiddleLine_OfCartridge(uint16 entry);

/** The message to show for one of the lines above. */
uint16 RiddleLine_Own(int line);

#endif  // RIDDLE_LINES_H
