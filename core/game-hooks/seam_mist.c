/* @layer core-game-hooks @kind native */
// The bank of clouds at the foot of Death Mountain (seam_mist.h). It is made of round puffs in a row along the border:
// every third one lies on the line, the others stand out to both sides, and all of them drift along with the wind.
#include "game_hooks_internal.h"
#include "fluid/fluid_state.h"
#include "seam_colors.h"
#include "seam_mist.h"
#include "seam_pieces.h"
#include "shown_area.h"

enum {
  kMaxPuffs = 640,
  kStep = 6,
  kStepsPast = 4,
  kInRow = 3,
  kWaver = 5,
  kFar = 8,
  kFarDice = 7,
  kMiddleRadius = 11,
  kSideRadius = 6,
  kRadiusDice = 4,
  kEndFirst = 14,
  kEndWhole = 28,
  kLeastRadius = 3,
  kShadeDown = 5,
  kPuffReach = 40,
  kMountain = 0x03,
  kDarkWorld = 0x40,
  // Where the mountain has the two colors of its clouds.
  kCloudBody = 55,
  kCloudShade = 53,
  // The first color of a palette row is never drawn, so the two stand there for the picture.
  kBodySlot = 48,
  kShadeSlot = 64,
  // As a part of the ground, like the clouds of the game, so both have the same light.
  kCloudEntry = 0x7100,
  // What lies past the own area counts as well: the areas beside it are laid in there.
  kBesides = 0,
  kGroundLow = 7,
  kGroundHigh = 11,
};

typedef struct MistBank {
  bool is_down;
  uint16 line, from, to;
} MistBank;

typedef struct Puff {
  int x, y, radius;
} Puff;

static const MistBank kLightBanks[] = {
  {true, 1536, 0, 216},      {false, 1024, 1544, 1720}, {false, 1024, 2008, 2088}, {false, 1024, 2280, 2344},
  {false, 1024, 2440, 2712}, {false, 1024, 2744, 3128}, {false, 1024, 3224, 3296}, {false, 1024, 3392, 3416},
  {false, 1024, 3448, 3584}, {true, 3584, 976, 1024},   {true, 3584, 320, 512},    {false, 512, 3584, 4096},
};
static const MistBank kDarkBanks[] = {
  {true, 1536, 0, 256},      {false, 1024, 1544, 1720}, {false, 1024, 2008, 2088}, {false, 1024, 2280, 2344},
  {false, 1024, 2440, 2712}, {false, 1024, 2744, 2808}, {false, 1024, 2840, 3128}, {false, 1024, 3224, 3304},
  {false, 1024, 3384, 3584}, {true, 3584, 1008, 1024},  {true, 3584, 320, 480},    {false, 512, 3600, 4080},
};

static Puff s_puffs[kMaxPuffs];
static int s_count, s_left, s_top, s_world = -1;
static int s_drift_x, s_drift_y;
static uint16 s_body, s_shade;

// How far the wind has carried the clouds, in pixels.
EMSCRIPTEN_KEEPALIVE
void WasmSeamMistDrift(int right, int down) {
  s_drift_x = right;
  s_drift_y = down;
}

static int Dice(int number, int turn) {
  uint32 v = (uint32)number * 2654435761u + (uint32)turn * 2654404609u;
  v = (v ^ v >> 15) * 2246822519u;
  return (int)((v ^ v >> 13) & 0xffff);
}

static int StepOf(int at) { return at >= 0 ? at / kStep : -((kStep - 1 - at) / kStep); }

static void AddPuff(const MistBank *bank, int number, int drift) {
  const int along = number * kStep + drift + Dice(number, 1) % kWaver - kWaver / 2, side = ((number % kInRow) + kInRow) % kInRow;
  const int end = IntMin(IntMin(along - bank->from, bank->to - along) + kEndFirst, kEndWhole);
  if (end <= 0 || s_count == kMaxPuffs) return;
  const int far = side == 0 ? 0 : (kFar + Dice(number, 2) % kFarDice) * (side == 1 ? -1 : 1) * end / kEndWhole;
  const int whole = (side == 0 ? kMiddleRadius : kSideRadius) + Dice(number, 3) % kRadiusDice;
  const int radius = IntMax(kLeastRadius, whole * (kEndFirst + end) / (kEndFirst + kEndWhole));
  s_puffs[s_count++] = bank->is_down ? (Puff){bank->line + far, along, radius} : (Puff){along, bank->line + far, radius};
}

static void AddBank(const MistBank *bank, int top, int across, int down) {
  const int start = bank->is_down ? top : s_left, size = bank->is_down ? down : across;
  const int beside = bank->is_down ? s_left : top, depth = bank->is_down ? across : down;
  if (bank->line < beside - kPuffReach || bank->line > beside + depth + kPuffReach) return;
  const int drift = bank->is_down ? s_drift_y : s_drift_x;
  const int first = IntMax(bank->from, start - kPuffReach), last = IntMin(bank->to, start + size + kPuffReach);
  for (int i = StepOf(first - drift) - kStepsPast; first < last && i <= StepOf(last - drift) + kStepsPast; i++) AddPuff(bank, i, drift);
}

static void ReadCloudColors(int world) {
  uint16 colors[kSeamColors_Slots];
  if (world == s_world) return;
  s_world = world;
  SeamColors_Read(kMountain | world, colors);
  s_body = colors[kCloudBody];
  s_shade = colors[kCloudShade];
}

void SeamMist_Begin(Ppu *ppu) {
  s_count = 0;
  const int area = ShownArea();
  // The clouds drift, so only the core in play draws them, also over what its copies have laid beside its own area.
  if (!SeamColors_IsLand(ppu) || Fluid_IsSleeping() || area < 0 || area >= 0x80) return;
  const MistBank *banks = area & kDarkWorld ? kDarkBanks : kLightBanks;
  const int count = area & kDarkWorld ? countof(kDarkBanks) : countof(kLightBanks);
  SeamColors_Corner(ppu, &s_left, &s_top);
  for (int i = 0; i < count; i++) AddBank(&banks[i], s_top - ppu->extraTopBottom, 256 + 2 * ppu->extraLeftRight, 240 + 2 * ppu->extraTopBottom);
  if (s_count == 0) return;
  ReadCloudColors(area & kDarkWorld);
  ppu->cgram[kBodySlot] = s_body;
  ppu->cgram[kShadeSlot] = s_shade;
}

static int HalfWidth(int radius, int away) {
  const int rest = radius * radius - away * away + radius / 2;
  int half = 0;
  while ((half + 1) * (half + 1) <= rest) half++;
  return half;
}

static void DrawPuffs(PpuZbufType *line, int width, int row, int down, int slot) {
  for (int i = 0; i < s_count; i++) {
    const Puff *puff = &s_puffs[i];
    const int away = row - puff->y - down;
    if (away > puff->radius || -away > puff->radius) continue;
    const int half = HalfWidth(puff->radius, away), middle = puff->x - s_left;
    for (int x = IntMax(0, middle - half); x <= IntMin(width - 1, middle + half); x++) {
      const int layer = line[x] >> 12;
      if (layer == kBesides || layer == kGroundLow || layer == kGroundHigh) line[x] = (PpuZbufType)(kCloudEntry | slot);
    }
  }
}

void GameHook_SeamMistLine(Ppu *ppu, int y) {
  if (s_count == 0) return;
  PpuZbufType *line = ppu->bgBuffers[0].data + kPpuExtraLeftRight - ppu->extraLeftRight;
  const int width = 256 + 2 * ppu->extraLeftRight, row = s_top + y;
  DrawPuffs(line, width, row, kShadeDown, kShadeSlot);
  DrawPuffs(line, width, row, 0, kBodySlot);
}
