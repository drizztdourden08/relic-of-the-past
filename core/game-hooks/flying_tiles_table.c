/* @layer core-game-hooks @kind native */
// The flying tile designs the host sent (flying_tiles.h).
#include "game_hooks_internal.h"
#include "flying_tiles.h"

enum {
  kMaxDesigns = 31,
  kLayouts = 2,
  kMaxTiles = 22,
  kMaxSteps = 31,
  kHeadBytes = 4,
  kTableBytes = 32768,
};

static uint8 g_bytes[kTableBytes];
static FlyingTileLayout g_layouts[kMaxDesigns][kLayouts];
static int g_designs;
static uint32 g_allowed;

int FlyingTiles_Designs(void) { return g_designs; }
uint32 FlyingTiles_Allowed(void) { return g_allowed; }

const FlyingTileLayout *FlyingTiles_Layout(int design, int index) {
  const FlyingTileLayout *layout = &g_layouts[design][index];
  return layout->count != 0 ? layout : NULL;
}

// A width of 0 is a design without this layout. Returns the bytes read, 0 for a bad layout.
static int ReadLayout(const uint8 *src, int left, FlyingTileLayout *out) {
  *out = (FlyingTileLayout){ 0 };
  if (left < 1 || src[0] == 0)
    return left < 1 ? 0 : 1;
  if (left < kHeadBytes)
    return 0;
  int cells = src[0] * src[1], count = src[3], size = kHeadBytes + cells + count * 3;
  bool fits = src[0] <= kFloorWide && src[1] <= kFloorTall && src[2] >= 1 && src[2] <= kMaxSteps && count >= 1 && count <= kMaxTiles;
  if (!fits || left < size)
    return 0;
  const uint8 *spots = src + kHeadBytes + cells;
  *out = (FlyingTileLayout){ src[0], src[1], src[2], src[3], src + kHeadBytes, spots, spots + count * 2 };
  return size;
}

// |bytes|: for each design its wide and its small layout, each a width, a height, the steps, the count
// of tiles that rise, then the cells, the spots and the waits. |allowed|: a bit per design the player
// may meet. Returns the designs read, 0 for a bad table.
EMSCRIPTEN_KEEPALIVE
int WasmSetFlyingTiles(const uint8 *bytes, int size, uint32 allowed) {
  g_designs = 0;
  if (bytes == NULL || size <= 0 || size > kTableBytes)
    return 0;
  memcpy(g_bytes, bytes, (size_t)size);
  int at = 0, read = 0;
  for (; at < size && read < kMaxDesigns * kLayouts; read++) {
    int used = ReadLayout(g_bytes + at, size - at, &g_layouts[read / kLayouts][read % kLayouts]);
    if (used == 0)
      return 0;
    at += used;
  }
  if (at != size || read % kLayouts != 0)
    return 0;
  g_designs = read / kLayouts;
  g_allowed = allowed & ((1u << g_designs) - 1);
  return g_designs;
}
