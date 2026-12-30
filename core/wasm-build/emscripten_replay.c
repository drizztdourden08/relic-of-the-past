/* @layer core-wasm-build @kind native */
// The proof of a race: what was pressed on each frame, and a short hash of the memory every second.
// A second core plays the same log again (WasmReplayInit, WasmReplayTicks) and must reach the same
// hashes. docs/architecture/run-proof.md has the whole flow.
//
// Off (g_on == false, which is every core outside a race) nothing here runs and the loop is the loop of
// before. On, the drawing no longer decides anything: a frame that is not drawn runs the state half of
// the drawing (ZeldaViewStep), so the game reads the same view values on every machine. Vanilla Safe
// keeps the original order there: it has no wide view for the game to read.

#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <emscripten.h>

#include "src/types.h"
#include "src/variables.h"
#include "src/zelda_rtl.h"
#include "src/features.h"
#include "src/audio.h"
#include "src/spc_player.h"

#include "game_hooks.h"
#include "emscripten_internal.h"
#include "emscripten_replay.h"

#define TICKS_PER_CHECK 60
// Bit 7 of this byte says "the split line was reached", which only the drawing clears. No game code of
// a wide or normal picture reads it, so the hash leaves the byte out.
#define IRQ_FLAG_ADDRESS 0x128

typedef struct { uint32 word, count; } ReplayRun;
typedef struct { uint32 hash, frame, ms; } ReplayCheck;

static bool g_on;
static ReplayRun *g_runs;
static uint32 g_runs_n, g_runs_cap;
static ReplayCheck *g_checks;
static uint32 g_checks_n, g_checks_cap;
static uint32 g_ticks;
static double g_last_ms;

static void *Grow(void *at, uint32 used, uint32 *cap, size_t size) {
  if (used < *cap) return at;
  *cap = *cap ? *cap * 2 : 1024;
  void *grown = realloc(at, *cap * size);
  if (grown == NULL) Die("The proof of the race has no room left");
  return grown;
}

static uint32 HashWords(uint32 hash, const uint8 *bytes, size_t length) {
  for (size_t i = 0; i < length; i += 4) {
    uint32 word;
    memcpy(&word, bytes + i, 4);
    hash = (hash ^ word) * 16777619u;
    hash ^= hash >> 15;
  }
  return hash;
}

static uint32 HashOfGame(void) {
  const uint8 kept = g_ram[IRQ_FLAG_ADDRESS];
  g_ram[IRQ_FLAG_ADDRESS] = 0;
  uint32 hash = HashWords(HashWords(2166136261u, g_ram, 0x20000), g_zenv.sram, 0x2000);
  g_ram[IRQ_FLAG_ADDRESS] = kept;
  return hash;
}

static bool StepsTheView(void) {
  return g_on && !(g_wanted_gate_words[3] & kFeatures3_VanillaSafe);
}

void Replay_NoteTick(int inputs, int steps) {
  if (!g_on) return;
  uint32 word = (uint16)inputs | (uint32)(uint8)steps << 16 | (uint32)(ZeldaIsMusicPlaying() ? 1 : 0) << 24;
  if (g_runs_n && g_runs[g_runs_n - 1].word == word) {
    g_runs[g_runs_n - 1].count++;
    return;
  }
  g_runs = Grow(g_runs, g_runs_n, &g_runs_cap, sizeof(*g_runs));
  g_runs[g_runs_n++] = (ReplayRun) { word, 1 };
}

void Replay_AfterStep(bool drawn_next) {
  if (!drawn_next && StepsTheView()) ZeldaViewStep(g_ppu_render_flags);
}

void Replay_EndTick(void) {
  if (!g_on || ++g_ticks % TICKS_PER_CHECK) return;
  double now = emscripten_get_now();
  g_checks = Grow(g_checks, g_checks_n, &g_checks_cap, sizeof(*g_checks));
  g_checks[g_checks_n++] = (ReplayCheck) { HashOfGame(), g_frames_run, (uint32)(now - g_last_ms) };
  g_last_ms = now;
}

EMSCRIPTEN_KEEPALIVE
void WasmReplayRecord(int on) {
  g_on = on != 0;
  g_runs_n = g_checks_n = g_ticks = 0;
  g_last_ms = emscripten_get_now();
}

// The app leaves this file for a race, so the log begins with the very first frame.
void Replay_StartIfAsked(void) {
  if (access("/race_proof", F_OK) == 0) WasmReplayRecord(1);
}

// 0 ticks so far, 1 the runs of equal ticks and 2 their number, 3 the checks and 4 their number.
EMSCRIPTEN_KEEPALIVE
int WasmReplayGet(int what) {
  switch (what) {
    case 0: return g_ticks;
    case 1: return (int)(uintptr_t)g_runs;
    case 2: return g_runs_n;
    case 3: return (int)(uintptr_t)g_checks;
    case 4: return g_checks_n;
  }
  return 0;
}

// main() without a window or sound: a core that only plays what it is given.
EMSCRIPTEN_KEEPALIVE
int WasmReplayInit(void) {
  BootCore();
  ZeldaReadSram();
  WasmReplayRecord(1);
  return 1;
}

EMSCRIPTEN_KEEPALIVE
void WasmReplayTicks(int word, int count) {
  const int inputs = word & 0xffff, steps = word >> 16 & 0xff;
  for (int tick = 0; tick < count; tick++) {
    FlushPendingVolumes();
    g_zenv.player->port_to_snes[0] = word >> 24 & 1;
    Replay_NoteTick(inputs, steps);
    for (int i = 0; i < steps; i++) {
      ZeldaRunFrame(inputs);
      g_frames_run++;
      Replay_AfterStep(false);
    }
    Replay_EndTick();
  }
}
