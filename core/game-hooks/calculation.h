/* @layer core-game-hooks @kind native */
#ifndef CALCULATION_H
#define CALCULATION_H

#include "src/types.h"

// A calculation runs the game's own code to find something out, such as where he can walk, and nothing of
// it has happened. Between Open and Close every variable of the core may change; Close puts all of them back,
// the game memory and what the hooks remember beside it. The answer goes into memory from malloc, taken
// before Open. Open says no when there is no room for the copy.
bool Calculation_Open(void);
void Calculation_Close(void);

// True in between. What cannot be put back asks this first: a word to the host, a sound, a vibration.
bool Calculation_IsRunning(void);

#endif // CALCULATION_H
