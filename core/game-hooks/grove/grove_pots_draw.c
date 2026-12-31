/* @layer core-game-hooks @kind native */
// The clearing of the Dark World during the pot game: the bully, his friend and the pots.
#include "grove_internal.h"

enum {
  kPotFlags = 0x22,
  kBullyFlags = 0x2d,
  kBullyHead = 0x20,
  kBullyBody = 0x22,
  kBullyStep = 0x04,
  kFriendFlags = 0x2b,
  kFlip = 0x40,
  kBullyX = 286,
  kBullyFoot = 242,
  kFriendX = 306,
  kFriendFoot = 246,
  kDropFrames = 112,     // grove_pots.c
  kLeapFrames = 40,
  kPotFall = 14,
  kLiftFrames = 14,
  kRevealFrames = 70,    // grove_pots.c, both
  kRevealLost = 120,
};

static int Arc(int t, int length, int height) { return 4 * height * t * (length - t) / (length * length); }

static void DrawFriend(int x, int y, int z) {
  Grove_Figure(z);
  Grove_Shadow(x, y, true);
  Grove_Picture(x, y, z, (uint8)(frame_counter >> 3 & 1) * 2, kFriendFlags);
}

static void DrawBully(void) {
  bool busy = g_grove->phase == kGrove_Play || g_grove->phase == kGrove_Ready;
  bool step = frame_counter >> (busy ? 3 : 5) & 1;
  uint8 flags = kBullyFlags | (Grove_LinkX() > kBullyX ? kFlip : 0);
  int hop = busy && step ? 2 : 0;
  Grove_Figure(hop);
  Grove_Shadow(kBullyX, kBullyFoot + 1, true);
  Grove_Picture(kBullyX, kBullyFoot, hop, step ? kBullyStep : kBullyBody, flags);
  Grove_Picture(kBullyX, kBullyFoot + 1, hop + 8, kBullyHead, flags);
}

// How far pot |i| is above the ground: it falls into place at the start.
static int PotHeight(int i) {
  if (g_grove->phase != kGrove_Ready) return 0;
  int since = kDropFrames - g_grove->timer - kLeapFrames - i * 6;
  return since < 0 ? -1 : since >= kPotFall ? 0
                                            : (kPotFall - since) * 8;
}

// The lifted pot rises from its place to above Link's head.
static void DrawLifted(GrovePoint s, uint8 tile) {
  const GrovePots *p = &g_grove->pots;
  int since = (p->chosen == p->who ? kRevealFrames : kRevealLost) - g_grove->timer;
  int t = since > kLiftFrames ? kLiftFrames : since;
  int x = s.x + (Grove_LinkX() - s.x) * t / kLiftFrames, y = s.y + (Grove_LinkY() + 8 - s.y) * t / kLiftFrames;
  Grove_Figure(t * 22 / kLiftFrames);
  Grove_Picture(x, y, t * 22 / kLiftFrames, tile, kPotFlags);
}

static void DrawPots(void) {
  const GrovePots *p = &g_grove->pots;
  uint8 tile = Grove_PotTile();
  if (tile == 0) return;
  bool open = g_grove->phase == kGrove_Reveal;
  for (int i = 0; i < p->count; i++) {
    GrovePoint s = GrovePots_Spot(i);
    if (open && i == p->chosen) {
      DrawLifted(s, tile);
      continue;
    }
    int z = PotHeight(i);
    if (z < 0) continue;
    if (open && i == p->who && g_grove->timer < 60) z = 18;
    Grove_Figure(z);
    Grove_Shadow(s.x, s.y + 1, true);
    Grove_Picture(s.x, s.y, z, tile, kPotFlags);
  }
}

// Found, he leaps back to the bully's side.
static void LeapHome(GrovePoint from, int since) {
  int t = since < 0 ? 0 : since > kLeapFrames ? kLeapFrames
                                              : since;
  int bounce = t == kLeapFrames ? Arc(frame_counter & 15, 16, 8) : Arc(t, kLeapFrames, 34);
  DrawFriend(from.x + (kFriendX - from.x) * t / kLeapFrames, from.y - 1 + (kFriendFoot - from.y + 1) * t / kLeapFrames, bounce);
}

// Where the friend is: beside the bully, on his way to his place, or in the open under a lifted pot.
static void DrawHiding(void) {
  const GrovePots *p = &g_grove->pots;
  if (g_grove->phase < kGrove_Ready || p->count == 0) {
    DrawFriend(kFriendX, kFriendFoot, Arc(frame_counter & 31, 32, 5));
    return;
  }
  GrovePoint s = GrovePots_Spot(p->who);
  if (g_grove->phase == kGrove_Ready) {
    int since = kDropFrames - g_grove->timer, t = since > kLeapFrames ? kLeapFrames : since;
    if (PotHeight(p->who) == 0) return;
    DrawFriend(kFriendX + (s.x - kFriendX) * t / kLeapFrames, kFriendFoot + (s.y - 1 - kFriendFoot) * t / kLeapFrames, Arc(t, kLeapFrames, 30));
  } else if (g_grove->phase >= kGrove_Reveal && p->chosen == p->who) {
    LeapHome(s, g_grove->phase == kGrove_Reveal ? kRevealFrames - kLiftFrames - g_grove->timer : kLeapFrames);
  } else if (g_grove->phase == kGrove_Reveal && g_grove->timer < 60) {
    DrawFriend(s.x, s.y - 1, Arc(frame_counter & 15, 16, 8));
  }
}

void GrovePots_Draw(void) {
  DrawBully();
  if (g_grove->phase >= kGrove_Ready) DrawPots();
  DrawHiding();
}
