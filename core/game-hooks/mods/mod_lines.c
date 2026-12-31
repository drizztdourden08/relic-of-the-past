/* @layer core-game-hooks @kind native */
// Lines of text that mods bring along.
//
// The host encodes the lines of all active mods with the letters of the active language and hands them
// over as one packed list, the shape the game's own dialogue has. A line of a mod carries a bit no line of
// the game, of a seed or of the added palace has, so none of them can clash. The host numbers the lines of
// all mods in one row, so two mods never share a number either.
//
// The text engine copies a line into its own buffer when the box opens and never reads the list while it
// shows, so a new list between two frames cannot pull the text from under an open box. A box that a state
// holds open stands in the game's memory and needs no list.
#include <stdlib.h>
#include "../game_hooks_internal.h"
#include "mod_lines.h"

enum { kModLineBit = 0x2000 };

static MemBlk g_lines = {NULL, 0};

// How many bytes of lines the core holds now: |size|, or 0 when there are none.
EMSCRIPTEN_KEEPALIVE
int WasmSetModLines(const uint8 *packed, int size) {
  free((void *)g_lines.ptr);
  g_lines = (MemBlk){NULL, 0};
  if (packed == NULL || size <= 0) return 0;
  uint8 *own = malloc((size_t)size);
  if (own == NULL) return 0;
  memcpy(own, packed, (size_t)size);
  g_lines = (MemBlk){own, (size_t)size};
  return size;
}

static bool IsLineOfMod(int line) {
  return line >= kModLineBit && line < 2 * kModLineBit;
}

static MemBlk LineOf(int line) {
  if (!IsLineOfMod(line)) return (MemBlk){NULL, 0};
  return FindIndexInMemblk(g_lines, (size_t)(line - kModLineBit));
}

bool Mods_MaySpeak(void) {
  return g_lines.size != 0 || IsLineOfMod(dialogue_message_index);
}

bool Mods_LineExists(int line) {
  return LineOf(line).size != 0;
}

bool Mods_ServeLine(int line, MemBlk *text) {
  MemBlk found = LineOf(line);
  if (found.size == 0) return false;
  *text = found;
  return true;
}
