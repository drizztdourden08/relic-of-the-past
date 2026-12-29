/* @layer core-game-hooks @kind native */
// The ring of six trees both games are played in, and the line between two of them that keeps the ball
// and Link inside while a game runs.
#include "grove_internal.h"

enum { kLinkRoom = 10 };  // how far inside a line the middle of Link's body stays

const GrovePoint kGroveTree[kGrove_Trees] = {{240, 137}, {336, 219}, {353, 333}, {256, 394}, {144, 333}, {144, 219}};

// The direction into the clearing from the line between tree i and the next one, kGrove_One long.
const GrovePoint kGroveNormal[kGrove_Trees] = {{-665, 779}, {-1013, 151}, {-544, -868}, {490, -899}, {1024, 0}, {665, 779}};

// How far (x, y) lies inside the line of gap |i|, in pixels.
int Grove_Inside(int i, int x, int y) {
  return ((x - kGroveTree[i].x) * kGroveNormal[i].x + (y - kGroveTree[i].y) * kGroveNormal[i].y) / kGrove_One;
}

// Holds Link in the ring: a step over a line is taken back along it, so he slides beside the animals.
void Grove_KeepLinkIn(void) {
  for (int i = 0; i < kGrove_Trees; i++) {
    int short_by = kLinkRoom - Grove_Inside(i, Grove_LinkX(), Grove_LinkY());
    if (short_by <= 0) continue;
    Link_CancelDash();
    link_x_coord += (short_by * kGroveNormal[i].x + (kGroveNormal[i].x > 0 ? kGrove_One - 1 : 1 - kGrove_One)) / kGrove_One;
    link_y_coord += (short_by * kGroveNormal[i].y + (kGroveNormal[i].y > 0 ? kGrove_One - 1 : 1 - kGrove_One)) / kGrove_One;
  }
}
