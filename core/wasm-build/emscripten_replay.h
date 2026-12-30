/* @layer core-wasm-build @kind native */
#ifndef EMSCRIPTEN_REPLAY_H
#define EMSCRIPTEN_REPLAY_H

#include <stdbool.h>

// What main() does before SDL: the settings file, the assets, the core and its gate words.
void BootCore(void);

// The start of the log and the three places of the main loop. Each returns at once outside a race.
void Replay_StartIfAsked(void);
void Replay_NoteTick(int inputs, int steps);
void Replay_AfterStep(bool drawn_next);
void Replay_EndTick(void);

#endif  // EMSCRIPTEN_REPLAY_H
