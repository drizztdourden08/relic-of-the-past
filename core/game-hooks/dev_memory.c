/* @layer core-game-hooks @kind native */
// Bounded read and write of the game's memory for an automated tester and for tools that
// build a save in a core of their own. Two spaces, both checked on every call:
//   space 0, the work RAM: addresses 0x00000-0x1FFFF;
//   space 1, the save block: offsets 0x000-0x4FF of the file in play, which the game
//   keeps in work RAM from 0xF000 and writes to the save file when it saves.
// Values are 8 or 16 bits, little-endian. A range goes through one fixed buffer: a read
// copies memory into it, a write copies it into memory after the caller filled it.
// Gated on the requested developer-tools bit, like the developer teleport, so a headless
// core can use it before its first frame. Nothing here runs unless an export is called.
#include "game_hooks_internal.h"
#include "dev_teleport.h"

enum {
  kDevMem_GateClosed = -1,  // developer tools are not requested
  kDevMem_OutOfRange = -2,  // unknown space, or the address range leaves the space
  kDevMem_BadWidth = -3,    // width is not 1 or 2, or a range is longer than the buffer
};

enum { kRamSize = 0x20000,
       kSaveBase = 0xF000,
       kSaveSize = 0x500,
       kRangeCap = 0x1000 };

static uint8 g_range[kRangeCap];

// Address in g_ram of |len| bytes at |addr| of |space|, or a negative code.
static int Resolve(int space, int addr, int len) {
  if (!DevTeleport_Gate()) return kDevMem_GateClosed;
  if (len < 1 || len > kRangeCap) return kDevMem_BadWidth;
  int size = space == 0 ? kRamSize : space == 1 ? kSaveSize
                                                : 0;
  if (addr < 0 || addr > size - len) return kDevMem_OutOfRange;
  return space == 1 ? kSaveBase + addr : addr;
}

static int ResolveValue(int space, int addr, int width) {
  if (width != 1 && width != 2) return DevTeleport_Gate() ? kDevMem_BadWidth : kDevMem_GateClosed;
  return Resolve(space, addr, width);
}

// The value at |addr|, 0-255 or 0-65535, or a negative code.
EMSCRIPTEN_KEEPALIVE
int WasmDevMemRead(int space, int addr, int width) {
  int at = ResolveValue(space, addr, width);
  if (at < 0) return at;
  return width == 2 ? (g_ram[at] | g_ram[at + 1] << 8) : g_ram[at];
}

// Writes the low |width| bytes of |value| at |addr|. 0, or a negative code.
EMSCRIPTEN_KEEPALIVE
int WasmDevMemWrite(int space, int addr, int width, int value) {
  int at = ResolveValue(space, addr, width);
  if (at < 0) return at;
  g_ram[at] = (uint8)value;
  if (width == 2) g_ram[at + 1] = (uint8)(value >> 8);
  return 0;
}

// Redraws the original HUD from memory after writes changed what it shows (hearts, magic,
// rupees, bombs, arrows, keys, the held item): the game's own refresh, which re-derives the
// held item, rebuilds the HUD tilemap and flags it for upload on the next vblank. 1 when
// done. 0 and nothing touched behind the gate, with no game in play (title, file select),
// during a transition, a dialogue or a menu, or while Link is dead.
EMSCRIPTEN_KEEPALIVE
int WasmDevRefreshHud(void) {
  if (DevTeleport_PlayState() != kDevTp_Ok) return 0;
  Hud_RefreshIcon();
  return 1;
}

// Address of the 4096-byte range buffer, or 0 behind the gate.
EMSCRIPTEN_KEEPALIVE
int WasmDevMemBuffer(void) {
  return DevTeleport_Gate() ? (int)(uintptr_t)g_range : 0;
}

// Copies |len| bytes at |addr| into the range buffer. |len|, or a negative code.
EMSCRIPTEN_KEEPALIVE
int WasmDevMemReadRange(int space, int addr, int len) {
  int at = Resolve(space, addr, len);
  if (at < 0) return at;
  memcpy(g_range, g_ram + at, (size_t)len);
  return len;
}

// Copies the first |len| bytes of the range buffer to |addr|. |len|, or a negative code.
EMSCRIPTEN_KEEPALIVE
int WasmDevMemWriteRange(int space, int addr, int len) {
  int at = Resolve(space, addr, len);
  if (at < 0) return at;
  memcpy(g_ram + at, g_range, (size_t)len);
  return len;
}
