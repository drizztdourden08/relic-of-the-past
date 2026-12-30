/* @layer core-game-hooks @kind native */
#include "calculation.h"
#include <stdlib.h>
#include <string.h>

// The linker's names for the first byte of the core's variables and the one after the last.
extern uint8 __global_base[], __data_end[];

static uint8 *g_copy;
static bool g_running;

static size_t Size(void) {
  return (size_t)(__data_end - __global_base);
}

bool Calculation_Open(void) {
  if (!g_copy) g_copy = malloc(Size());
  if (!g_copy) return false;
  memcpy(g_copy, __global_base, Size());
  g_running = true;
  return true;
}

// The copy was taken with nothing running, so this ends it as well.
void Calculation_Close(void) {
  memcpy(__global_base, g_copy, Size());
}

bool Calculation_IsRunning(void) {
  return g_running;
}
