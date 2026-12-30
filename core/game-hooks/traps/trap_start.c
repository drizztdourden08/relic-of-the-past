/* @layer core-game-hooks @kind native */
// The start Link gives when what he picked up is a trap: for a moment he throws up his arms with an open
// mouth, the first drawing of his fall into a pit, which looks the same whichever way he faces. A sprite pack
// that redraws him redraws this pose too. The receipt waits meanwhile: its clock and its place stand still
// and it shows nothing. A rabbit has no such drawing and only waits.
//
// Session state, never saved. Only the receipt of a trap starts it (trap_look.c).
#include "game_hooks_internal.h"
#include "src/ancilla.h"
#include "traps/trap_reveal.h"

enum { kStartFrames = 30,
       kPose_Falling = 4,
       kPose_Rabbit = 0x21,
       kSound_Gasp = 38,
       kSound_Error = 60 };

static struct {
  uint8 left;
  bool kept;
  uint8 clock, y_lo, y_hi, y_sub, y_vel;
} g_start;

void TrapStart_Begin(void) {
  memset(&g_start, 0, sizeof(g_start));
  g_start.left = kStartFrames;
}

void TrapStart_End(void) { g_start.left = 0; }

static void KeepReceipt(int k) {
  g_start.kept = true;
  g_start.clock = ancilla_aux_timer[k];
  g_start.y_lo = ancilla_y_lo[k];
  g_start.y_hi = ancilla_y_hi[k];
  g_start.y_sub = ancilla_y_subpixel[k];
  g_start.y_vel = ancilla_y_vel[k];
  // The fanfare of the receipt gives way to a gasp.
  sound_effect_2 = 0;
  Ancilla_Sfx2_Near(kSound_Gasp);
}

bool TrapStart_Holds(int k) {
  if (g_start.left == 0) return false;
  if (!g_start.kept) KeepReceipt(k);
  ancilla_aux_timer[k] = g_start.clock;
  ancilla_y_lo[k] = g_start.y_lo;
  ancilla_y_hi[k] = g_start.y_hi;
  ancilla_y_subpixel[k] = g_start.y_sub;
  ancilla_y_vel[k] = g_start.y_vel;
  if (--g_start.left != 0) return true;
  Ancilla_Sfx2_Near(kSound_Error);
  return false;
}

bool TrapStart_Pose(uint8 *pose, uint8 *frame) {
  if (g_start.left == 0 || *pose == kPose_Rabbit) return false;
  *pose = kPose_Falling;
  *frame = 0;
  return true;
}
