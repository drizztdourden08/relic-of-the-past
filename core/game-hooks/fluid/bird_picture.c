/* @layer core-game-hooks @kind native */
// A lean pushes whole columns of the game's own picture up or down, so its pixels stay whole. Where that tears the
// outline, it is closed again. The two other heads are drawn here.
#include "../game_hooks_internal.h"
#include "bird_picture.h"

enum { kCell = 16,
       kTileBytes = 32,
       kSheet = 0xb540,
       kSheetStep = 0x40,
       kSheetRow = 0x200,
       kWingPictures = 3,
       kHeadSide = 8,
       kHeadColumn = 9,
       kHeadFrom = 8,
       kHeadMiddle = 12,
       kOutline = 5 };

typedef struct HeadPlace {
  uint8 first, last;  // the rows its own head takes
  uint8 top;          // where another one goes
} HeadPlace;

static const HeadPlace kHeads[kWingPictures] = {{4, 13, 5}, {4, 13, 4}, {4, 14, 5}};

static const char kHeadHere[] =
  "..5555.."
  ".511115."
  "51511515"
  "51511515"
  "51111115"
  ".566665."
  ".567765."
  "..5555..";
static const char kHeadAway[] =
  "..5555.."
  ".511115."
  "51111115"
  "51111115"
  "51111445"
  ".514445."
  "..5555.."
  "........";

int BirdPicture_Lift(int column, int lean) {
  static const int8 kSlope[kBirdPicture_MostLean + 1] = {0, 4, 7};  // of 32
  const int up = (2 * column - (kCell - 1)) * kSlope[abs(lean)], rounded = (abs(up) + 32) / 64;
  return (up < 0) == (lean < 0) ? rounded : -rounded;
}

static uint8 SheetPixel(int wings, int x, int y) {
  const uint8 *tile = g_ram + kSheet + wings * kSheetStep + (x >> 3) * kTileBytes + (y >> 3) * kSheetRow + (y & 7) * 2;
  const int bit = 7 - (x & 7);
  return ((tile[0] >> bit) & 1) | ((tile[1] >> bit) & 1) << 1 | ((tile[16] >> bit) & 1) << 2 | ((tile[17] >> bit) & 1) << 3;
}

static void PutPixel(uint8 *pixels, int x, int y, uint8 color) {
  if (color != 0 && x >= 0 && x < kBirdPicture_Side && y >= 0 && y < kBirdPicture_Side) pixels[y * kBirdPicture_Side + x] = color;
}

static void DrawBody(const BirdPose *pose, uint8 *pixels) {
  const HeadPlace *head = &kHeads[pose->wings];
  for (int x = 0; x < kCell; x++) {
    const int down = kBirdPicture_Edge - BirdPicture_Lift(x, pose->lean);
    for (int y = 0; y < kCell; y++) {
      const bool is_head = x >= kHeadColumn && y >= head->first && y <= head->last;
      if (!is_head || pose->look == kBirdLook_Side) PutPixel(pixels, x + kBirdPicture_Edge, y + down, SheetPixel(pose->wings, x, y));
    }
  }
}

static void DrawHead(const BirdPose *pose, uint8 *pixels) {
  if (pose->look == kBirdLook_Side) return;
  const char *head = pose->look == kBirdLook_Here ? kHeadHere : kHeadAway;
  const int down = kHeads[pose->wings].top + kBirdPicture_Edge - BirdPicture_Lift(kHeadMiddle, pose->lean);
  for (int i = 0; i < kHeadSide * kHeadSide; i++)
    if (head[i] != '.') PutPixel(pixels, kHeadFrom + kBirdPicture_Edge + i % kHeadSide, down + i / kHeadSide, (uint8)(head[i] - '0'));
}

static bool IsInk(const uint8 *pixels, int x, int y) {
  if (x < 0 || y < 0 || x >= kBirdPicture_Side || y >= kBirdPicture_Side) return false;
  const uint8 color = pixels[y * kBirdPicture_Side + x];
  return color != 0 && color != kOutline;
}

static void CloseOutline(uint8 *pixels) {
  for (int y = 0; y < kBirdPicture_Side; y++)
    for (int x = 0; x < kBirdPicture_Side; x++)
      if (pixels[y * kBirdPicture_Side + x] == 0 && (IsInk(pixels, x - 1, y) || IsInk(pixels, x + 1, y) || IsInk(pixels, x, y - 1) || IsInk(pixels, x, y + 1)))
        pixels[y * kBirdPicture_Side + x] = kOutline;
}

static void TurnAround(uint8 *pixels) {
  for (int y = 0; y < kBirdPicture_Side; y++)
    for (int x = 0; x < kBirdPicture_Side / 2; x++) {
      uint8 *left = &pixels[y * kBirdPicture_Side + x], *right = &pixels[y * kBirdPicture_Side + kBirdPicture_Side - 1 - x], kept = *left;
      *left = *right, *right = kept;
    }
}

void BirdPicture_Draw(const BirdPose *pose, uint8 pixels[kBirdPicture_Side * kBirdPicture_Side]) {
  memset(pixels, 0, kBirdPicture_Side * kBirdPicture_Side);
  DrawBody(pose, pixels);
  DrawHead(pose, pixels);
  CloseOutline(pixels);
  if (pose->to_left) TurnAround(pixels);
}
