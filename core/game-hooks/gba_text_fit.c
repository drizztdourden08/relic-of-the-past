/* @layer core-game-hooks @kind native */
/**
 * Keeps a rebuilt dialogue line inside the text box.
 *
 * A row of the box is 168 pixels (21 tiles), and the game's own text is broken by hand to
 * fit it. A line this port rebuilds with a longer word can pass that edge, and letters drawn
 * past it land in the next row's pixels. The row that holds the changed word is measured with
 * the font's own widths, and when it is too long it is broken once: at its last space that
 * still fits, or between two letters in a set that writes no spaces. The rest goes to the next
 * row of the box, or after a key press and a scroll when the row was the bottom one. A row
 * command that follows and would draw over the moved text becomes a scroll.
 *
 * The command bytes differ between the sets, so each one is found by asking the decoder.
 */
#include "gba_alttp_internal.h"

#include <string.h>

#include "src/variables.h"

uint32 Text_DecodeCmd(uint8 a, const uint8 *src);

enum {
  kWideLeadFirst = 0x88,
  kWideLeadLast = 0x89,
  kJapaneseFlag = 4,
  kFirstCommandByte = 0x67,
  kLastCommandByte = 0x87,
  kSpaceLetter = 0x59,
  kCommandScroll = 12,
  kCommandRow1 = 13,
  kCommandRow3 = 15,
  kCommandWaitKey = 23,
  kCommandIsLetter = 25,
  kCommandMask = 31,
  kRowWidthPx = 168,
  kWidestLetter = 11,
  kBottomRow = 2,
};

typedef struct Cut {
  int at;
  bool replaces_space;
} Cut;

bool GbaAlttpTextIsWideLead(uint8 c) {
  return (g_zenv.dialogue_flags & kJapaneseFlag) != 0 && c >= kWideLeadFirst && c <= kWideLeadLast;
}

int GbaAlttpTextTokenSize(const uint8 *at) {
  if (GbaAlttpTextIsWideLead(at[0]))
    return 2;
  return 1 + (int)(Text_DecodeCmd(at[0], at + 1) & 1);
}

static int CommandOf(const uint8 *at) {
  return (int)((Text_DecodeCmd(at[0], at + 1) >> 1) & kCommandMask);
}

static int WidthOf(const uint8 *at) {
  MemBlk widths = FindIndexInMemblk(g_zenv.dialogue_font_blk, 1);
  uint32 glyph = Text_DecodeCmd(at[0], at + 1) >> 6;
  int width = (widths.ptr != NULL && glyph < widths.size) ? widths.ptr[glyph] : kWidestLetter;
  return width > kWidestLetter ? kWidestLetter : width;
}

/** The one-byte code of |command| in the set in use, or 0 when the set has none. */
static uint8 CommandByte(int command) {
  static const uint8 kNoParameter[2] = {0, 0};
  for (int c = kFirstCommandByte; c <= kLastCommandByte; c++) {
    uint32 decoded = Text_DecodeCmd((uint8)c, kNoParameter);
    if ((decoded & 1) == 0 && (int)((decoded >> 1) & kCommandMask) == command)
      return (uint8)c;
  }
  return 0;
}

/** The row a row command moves the pen to, or -1 for any other command. */
static int RowOf(int command) {
  if (command == kCommandScroll)
    return kBottomRow;
  return (command >= kCommandRow1 && command <= kCommandRow3) ? command - kCommandRow1 : -1;
}

/** Turns the next row command into a scroll when it would draw on |row| or above it. */
static void KeepRowFree(uint8 *line, int length, int from, int row) {
  for (int at = from; at < length; at += GbaAlttpTextTokenSize(line + at)) {
    int command = CommandOf(line + at);
    if (RowOf(command) < 0)
      continue;
    uint8 scroll = CommandByte(kCommandScroll);
    if (command != kCommandScroll && RowOf(command) <= row && scroll != 0)
      line[at] = scroll;
    return;
  }
}

static int BreakAt(uint8 *line, int length, int capacity, Cut cut, int row) {
  uint8 bytes[2];
  int count = 0;
  if (row < kBottomRow) {
    bytes[count++] = CommandByte(kCommandRow1 + row + 1);
  } else {
    bytes[count++] = CommandByte(kCommandWaitKey);
    bytes[count++] = CommandByte(kCommandScroll);
  }
  int removed = cut.replaces_space ? 1 : 0;
  if (bytes[0] == 0 || bytes[count - 1] == 0 || length - removed + count > capacity)
    return length;
  memmove(line + cut.at + count, line + cut.at + removed, (size_t)(length - cut.at - removed));
  memcpy(line + cut.at, bytes, (size_t)count);
  length += count - removed;
  KeepRowFree(line, length, cut.at + count, row < kBottomRow ? row + 1 : kBottomRow);
  return length;
}

/** A place the row may be broken before the letter at |at|, when there is one. */
static void NoteCut(const uint8 *line, int at, int width, Cut *cut) {
  if (width == 0)
    return;
  bool wide = GbaAlttpTextIsWideLead(line[at]);
  if (!wide && line[at] != kSpaceLetter)
    return;
  cut->at = at;
  cut->replaces_space = !wide;
}

int GbaAlttpFitTextRow(uint8 *line, int length, int capacity, int changed_at) {
  int row = 0, width = 0;
  bool too_long = false, holds_change = false;
  Cut cut = {-1, false};
  for (int at = 0; at < length; at += GbaAlttpTextTokenSize(line + at)) {
    int command = CommandOf(line + at);
    if (command == kCommandIsLetter) {
      if (!too_long) {
        NoteCut(line, at, width, &cut);
        width += WidthOf(line + at);
        too_long = width > kRowWidthPx;
      }
      holds_change = holds_change || at == changed_at;
      if (too_long && holds_change)
        return cut.at < 0 ? length : BreakAt(line, length, capacity, cut, row);
      continue;
    }
    if (RowOf(command) < 0)
      continue;
    if (holds_change)
      return length;
    row = RowOf(command);
    width = 0;
    too_long = false;
    cut.at = -1;
  }
  return length;
}
