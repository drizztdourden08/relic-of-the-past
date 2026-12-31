/* @layer core-game-hooks @kind native */
// The run clock: counts the frames a file is played and tells the host the moments a run is
// made of. It reads the game's bytes and writes none of them: nothing here reaches the save
// bytes, a save state or the game's own flow, so the game runs the same with the clock on.
//
// Gate: the host's switch (WasmSetRunClock), set from the profile's run timer setting. Off,
// every entry returns on its first line and no host call is made. It needs no feature bit: the
// clock changes nothing the game reads, so Vanilla Safe leaves it available.
//
// The frame count is a plain static. A save-state load does not rewind it, which is the rule
// of the timer: loading a state never turns the clock back.
//
// Host calls, all through window.__onRunEvent(kind, a, b, frames):
//   1 file entered (slot, hash of the slot's save block)   2 new file (slot)
//   3 save and quit   4 death   5 the triforce room   6 story event (code, held)   7 saved (hash)
// A story event is held when the file already had it on the first frame of play after an entry,
// a state load or a new run on the same file: it did not happen in front of this clock.
// A story event code is an event ledger id, or 1000 (the captive is safe in the sanctuary) or
// 1001 (the sword is out of the pedestal), two facts the game records by itself. Each code is
// sent once per file entry; the host keeps a split it already has.
#include "game_hooks_internal.h"
#include "calculation.h"
#include "run_clock.h"
#include "fluid/fluid_state.h"

#define SLOT_BYTES 0x500
#define SLOT_COUNT 3
#define FNV_OFFSET 2166136261u
#define FNV_PRIME 16777619u
#define STORY_CODE_ESCAPE 1000
#define STORY_CODE_SWORD 1001
#define PROGRESS_CAPTIVE_SAFE 2
#define PEDESTAL_AREA 0x80
#define PEDESTAL_PULLED_BIT 0x40

enum { kRunEvent_FileEntered = 1,
       kRunEvent_NewFile = 2,
       kRunEvent_SaveQuit = 3,
       kRunEvent_Death = 4,
       kRunEvent_Finished = 5,
       kRunEvent_Story = 6,
       kRunEvent_Saved = 7 };

static bool s_on;
static bool s_in_file;
static bool s_scan_due;
static bool s_held;
static bool s_escape_sent;
static bool s_sword_sent;
static bool s_finish_sent;
static uint8 s_prev_module = 0xFF;
static uint32 s_frames;
static uint32 s_hash;
static uint8 s_seen[(kEventCount + 7) / 8];

static void Emit(int kind, int a, int b) {
  if (Calculation_IsRunning()) return;
  EM_ASM({ if (typeof window !== 'undefined' && window.__onRunEvent) window.__onRunEvent($0, $1, $2, $3); }, kind, a, b, (int)s_frames);
}

static int Slot(void) {
  int slot = (srm_var1 >> 1) - 1;
  return (slot >= 0 && slot < SLOT_COUNT) ? slot : -1;
}

// FNV-1a over the slot's save block. The block changes only when the game saves, so a new
// value is a save, and the value itself tells the host whether the file is the one it knew.
static uint32 SlotHash(void) {
  int slot = Slot();
  if (slot < 0) return 0;
  const uint8 *block = g_zenv.sram + slot * SLOT_BYTES;
  uint32 hash = FNV_OFFSET;
  for (int i = 0; i < SLOT_BYTES; i++) hash = (hash ^ block[i]) * FNV_PRIME;
  return hash;
}

static bool InFile(uint8 module) {
  return module >= MODULE_PRE_DUNGEON && module != MODULE_ATTRACT && module < MODULE_CREDITS;
}

static void ForgetSent(void) {
  memset(s_seen, 0, sizeof(s_seen));
  s_escape_sent = false;
  s_sword_sent = false;
  s_scan_due = true;
  s_hash = SlotHash();
}

static void SendFinish(void) {
  if (s_finish_sent) return;
  s_finish_sent = true;
  Emit(kRunEvent_Finished, 0, 0);
}

static void ModuleEdge(uint8 module) {
  if (module == MODULE_SAVE_AND_QUIT) Emit(kRunEvent_SaveQuit, 0, 0);
  if (module == MODULE_TRIFORCE_ROOM) SendFinish();
}

static void WatchSave(void) {
  if (Slot() < 0) return;
  uint32 hash = SlotHash();
  if (hash == s_hash) return;
  s_hash = hash;
  Emit(kRunEvent_Saved, (int)hash, 0);
}

// Events the file already holds when it is entered, or when a state is loaded: the ledger's
// bits are level facts, so a run that starts late still shows them.
static void ScanLedger(void) {
  for (int id = 0; id < kEventCount; id++)
    if (GameHook_HasEvent((EventId)id)) RunClock_Event(id);
}

static void WatchLevels(void) {
  s_held = s_scan_due;
  if (s_scan_due) {
    s_scan_due = false;
    ScanLedger();
  }
  if (!s_escape_sent && sram_progress_indicator >= PROGRESS_CAPTIVE_SAFE) {
    s_escape_sent = true;
    Emit(kRunEvent_Story, STORY_CODE_ESCAPE, s_held);
  }
  if (!s_sword_sent && (save_ow_event_info[PEDESTAL_AREA] & PEDESTAL_PULLED_BIT)) {
    s_sword_sent = true;
    Emit(kRunEvent_Story, STORY_CODE_SWORD, s_held);
  }
  s_held = false;
}

bool RunClock_On(void) {
  return s_on;
}

void RunClock_FrameEnd(void) {
  if (!s_on) return;
  const uint8 module = main_module_index;
  const bool in_file = InFile(module);
  if (in_file && !s_in_file) {
    ForgetSent();
    s_finish_sent = false;
    Emit(kRunEvent_FileEntered, Slot(), (int)s_hash);
  }
  // A save written on the frame the file is left still counts as this file's save.
  if (!in_file && s_in_file) {
    WatchSave();
    // The save and quit of the game over screen goes to the title with no fading module between.
    if (s_prev_module == MODULE_GAME_OVER && module == MODULE_INTRO) Emit(kRunEvent_SaveQuit, 0, 0);
    if (module >= MODULE_CREDITS) SendFinish();
  }
  if (in_file) {
    if (module != s_prev_module) ModuleEdge(module);
    // A change of place that ran between two pictures took no time.
    if (module != MODULE_TRIFORCE_ROOM && !Fluid_IsHidden()) s_frames++;
    WatchSave();
    if (module == MODULE_DUNGEON || module == MODULE_OVERWORLD) WatchLevels();
  }
  s_in_file = in_file;
  s_prev_module = module;
}

void RunClock_Event(int id) {
  if (!s_on || !s_in_file || (unsigned)id >= (unsigned)kEventCount) return;
  uint8 *byte = &s_seen[id >> 3];
  uint8 mask = (uint8)(1u << (id & 7));
  if (*byte & mask) return;
  *byte |= mask;
  Emit(kRunEvent_Story, id, s_held);
}

void RunClock_NewFile(void) {
  if (!s_on) return;
  Emit(kRunEvent_NewFile, Slot(), 0);
}

void RunClock_Death(void) {
  if (!s_on || !s_in_file) return;
  Emit(kRunEvent_Death, 0, 0);
}

// The host's switch. Turning it on forgets where the game was, so the next frame inside a file
// reports that file as entered.
EMSCRIPTEN_KEEPALIVE
void WasmSetRunClock(int on) {
  s_on = on != 0;
  s_in_file = false;
  s_prev_module = 0xFF;
}

EMSCRIPTEN_KEEPALIVE
int WasmGetRunFrames(void) {
  return (int)s_frames;
}

// After a save-state load: the save block and the story bytes are the state's now. The block is
// taken as it stands, with no save reported, and each event is free to be sent again.
EMSCRIPTEN_KEEPALIVE
void WasmRunClockResync(void) {
  if (!s_on) return;
  ForgetSent();
}

EMSCRIPTEN_KEEPALIVE
int WasmGetRunSlot(void) {
  return s_on ? Slot() : -1;
}

EMSCRIPTEN_KEEPALIVE
int WasmGetRunSlotHash(void) {
  return (int)SlotHash();
}
