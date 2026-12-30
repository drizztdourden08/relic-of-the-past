/* @layer core-game-hooks @kind native */
#include "session_marks.h"
#include "game_hooks_internal.h"
#include <stdlib.h>

enum { kLastModuleBeforePlay = 5 };

// The linker names both ends of a section after the section.
extern uint8 __start_session_marks[], __stop_session_marks[];

static uint8 *g_first;  // as the app starts with them
static uint8 *g_kept;

static size_t Size(void) {
  return (size_t)(__stop_session_marks - __start_session_marks);
}

// Runs before anything else in the core, so no mark has moved yet.
__attribute__((constructor)) static void TakeFirst(void) {
  g_first = malloc(Size());
  g_kept = malloc(Size());
  if (g_first) memcpy(g_first, __start_session_marks, Size());
}

void SessionMarks_Reset(void) {
  if (g_first) memcpy(__start_session_marks, g_first, Size());
}

void SessionMarks_Keep(void) {
  if (g_kept) memcpy(g_kept, __start_session_marks, Size());
}

void SessionMarks_PutBack(void) {
  if (g_kept) memcpy(__start_session_marks, g_kept, Size());
}

void SessionMarks_FrameEnd(int module, int module_before) {
  if (module != module_before && module <= kLastModuleBeforePlay) SessionMarks_Reset();
}

// How many marks' bytes differ from their first value, for a test.
EMSCRIPTEN_KEEPALIVE
int WasmDevSessionMarksMoved(void) {
  if (!(enhanced_features0 & kFeatures0_DeveloperTools) || !g_first) return -1;
  int moved = 0;
  for (size_t i = 0; i < Size(); i++) moved += __start_session_marks[i] != g_first[i];
  return moved;
}
