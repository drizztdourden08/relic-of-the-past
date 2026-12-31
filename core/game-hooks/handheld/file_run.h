/* @layer core-game-hooks @kind native */
// Link runs beside the chosen file of the file select, in the game's own screen and in the host's.
#ifndef HANDHELD_FILE_RUN_H
#define HANDHELD_FILE_RUN_H

#include "src/types.h"

enum { kFileRun_Steps = 8,
       kFileRun_Head = 0x8040 };  // his face, where the game's sheet of Link holds it

typedef struct FileRunStep {
  uint16 body;  // the place of the body on the same sheet
  int8 bob;         // the head and all he carries go up with the step
  uint8 frames;
  bool is_mirrored;
} FileRunStep;

/** One step of the run, 0 to kFileRun_Steps - 1: the steps of his walk toward the player. */
const FileRunStep *FileRun_Step(int step);

/** Link beside file |k| was drawn from |oam| on. Call site: SelectFile_Func5_DrawOams (select_file.c). */
void GameHook_FileSelectRuns(int k, OamEnt *oam);

#endif  // HANDHELD_FILE_RUN_H
