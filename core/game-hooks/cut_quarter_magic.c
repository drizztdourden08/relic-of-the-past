/* @layer core-game-hooks @kind native */
// Quarter magic: the powder in the pond of the Pyramid (kCutContent_QuarterMagic).
//
// The cartridge is ready for a magic meter that drains at a quarter of the cost. The cost tables have
// a third column, read when the consumption level in the save is 2, and the bat at the smithy's well
// refuses to come only once that level is 2. Nothing ever stores a 2.
//
// With the option on, the fairy of the pond in room 278 stores it, for a Link who has half magic and
// throws the Magic Powder in. She keeps her usual scene: she rises, asks her question, speaks, fades
// and hands the powder back, and then says what changed. To a Link without half magic she says that
// something is missing and hands the powder back. At a quarter she gives her usual answer. A Link who
// lies to her or takes the powder back gets the vendored lines.
//
// The gift needs no memory of its own. The vendored handler never pairs the branch mark 1 with the
// powder, so that pair in the sprite's own bytes says that the gift was promised (Promised).
//
// The fortune teller has one more reading while Link is at a half. It takes the place in his list
// right after his reading about the bat (GameHook_FortuneReading).
//
// Two costs of the third column are not a quarter: the lamp takes 2 units out of 4 at level 0, and the
// cape drains as slowly as at a half. With the option on they are 1 unit and 16 frames.
//
// The meter's label reads 1/4 at a quarter: the two tiles that draw the "2" of "1/2" are repainted with
// a "4" while the level is 2, and put back when it is not. The repaint only touches tiles that hold the
// HUD sheet's own label, so a set with other label art keeps it.
//
// Off in every randomizer session, local, Archipelago or Archipelia (kFeatures3_ReceiptExport): the
// level there belongs to the seed's own half magic and capacity rules, and the pond is a check place.
// With the option off or Vanilla Safe on every hook hands back the vendored value and no tile is
// touched. The new lines are baked behind the randomizer's (game_hooks.h); a blob without them keeps
// the vendored lines.
#include "game_hooks_internal.h"
#include "cut_content.h"
#include "src/sprite.h"

enum {
  kHalf = 1,
  kQuarter = 2,
  kPyramidPond = 1,         // GameHook_WishPondHere
  kPowderItem = 13,         // the receive id of the Magic Powder
  kGiftBranch = 1,          // sprite_head_dir, the mark ai state 10 shows a closing line for
  kLampCost = 6,            // the row of kLinkItem_MagicCosts
  kLampQuarterCost = 1,
  kCapeQuarterFrames = 16,
  kMsg_GiveBack = 0x14d,    // "I will give this back to you then."
  kReadingBeforeHint = 7,   // the fortune teller's reading about the bat
  kReadings = 2,            // the readings he alternates between
  kBg3TileWords = 0x7000,   // word address of BG3 tile 0
  kTileWords = 8,
  kTileBytes = 16,
  kLabelMiddleTile = 0x051,
  kLabelRightTile = 0x0fa,
};

// The label's two tiles as a HUD sheet has them, and with the "2" redrawn as a "4". The digit starts in
// the last column of the middle tile and ends in the right tile. The first art is the one of the US, the
// European and the Japanese cartridge, the second one of the German and the two French cartridges.
typedef struct LabelTiles {
  uint8 middle[kTileBytes];
  uint8 right[kTileBytes];
} LabelTiles;

typedef struct LabelArt {
  LabelTiles half;
  LabelTiles quarter;
} LabelArt;

static const LabelArt kLabelArts[] = {
  {{{0x82, 0x82, 0x45, 0xc7, 0x4a, 0xcf, 0x77, 0xff, 0x6e, 0xff, 0x5e, 0xff, 0xbe, 0xff, 0xff, 0xff},
    {0x00, 0x00, 0xc0, 0xc0, 0x20, 0xe0, 0xa0, 0xe0, 0x20, 0xe0, 0xe3, 0xe0, 0x26, 0xe1, 0xd4, 0xf3}},
   {{0x82, 0x82, 0x45, 0xc7, 0x4a, 0xcf, 0x76, 0xff, 0x6e, 0xff, 0x5f, 0xff, 0xbf, 0xff, 0xff, 0xff},
    {0x00, 0x00, 0xc0, 0xc0, 0xa0, 0xe0, 0xa0, 0xe0, 0x20, 0xe0, 0xa3, 0xe0, 0xa6, 0xe1, 0xd4, 0xf3}}},
  {{{0x07, 0x07, 0x89, 0x8f, 0x92, 0x9f, 0xa7, 0xbf, 0xce, 0xff, 0x9e, 0xff, 0x3e, 0xff, 0xff, 0xff},
    {0x00, 0x00, 0xe0, 0xe0, 0x10, 0xf0, 0x90, 0xf0, 0x10, 0xf0, 0x63, 0xe0, 0x16, 0xf1, 0xf4, 0xf3}},
   {{0x07, 0x07, 0x89, 0x8f, 0x92, 0x9f, 0xa6, 0xbf, 0xce, 0xff, 0x9f, 0xff, 0x3f, 0xff, 0xff, 0xff},
    {0x00, 0x00, 0xe0, 0xe0, 0x90, 0xf0, 0x90, 0xf0, 0x10, 0xf0, 0x93, 0xf0, 0x96, 0xf1, 0xf4, 0xf3}}},
};

static bool Live(void) {
  return (enhanced_features4 & kCutContent_QuarterMagic) != 0 && (enhanced_features3 & kFeatures3_ReceiptExport) == 0;
}

static bool AtQuarter(void) {
  return Live() && link_magic_consumption >= kQuarter;
}

// Whether the fairy |k| holds the powder in the pond of the Pyramid.
static bool PowderInPyramid(int k) {
  return GameHook_WishPondHere() == kPyramidPond && sprite_graphics[k] == kPowderItem;
}

// Whether the fairy |k| promised the gift on this visit.
static bool Promised(int k) {
  return PowderInPyramid(k) && sprite_head_dir[k] == kGiftBranch;
}

// The pond's branch list (ai state 6, wish_pond_visit.c). True means the fairy has answered here.
bool CutQuarterMagic_PondAnswer(int k) {
  if (!Live() || !PowderInPyramid(k) || link_magic_consumption >= kQuarter) return false;
  bool gift = link_magic_consumption == kHalf;
  int line = gift ? kQuarterMagicMsg_Gift : kQuarterMagicMsg_Missing;
  if (gift) sprite_head_dir[k] = kGiftBranch;
  Sprite_ShowMessageUnconditional(DialogueLineExists(line) ? (uint16)line : kMsg_GiveBack);
  return true;
}

// The pond's receipt (ai state 9, wish_pond_visit.c), as the powder is handed back.
void CutQuarterMagic_PondGift(int k) {
  if (Live() && Promised(k)) link_magic_consumption = kQuarter;
}

// The pond's closing line (sprite_main.c, ai state 10): |vendored|, or what the gift changed.
uint16 GameHook_WishPondClosingLine(int k, uint16 vendored) {
  if (!Promised(k)) return vendored;
  bool told = AtQuarter() && DialogueLineExists(kQuarterMagicMsg_Closing);
  return told ? kQuarterMagicMsg_Closing : kMsg_GiveBack;
}

// The message of the fortune teller's reading |turn| of the two in |slots| (sprite_main.c). |readings|
// is his own table, in list order. At a half the reading about the pond goes in after the place of the
// one about the bat, and the ones behind it move back by one.
uint16 GameHook_FortuneReading(const uint8 *slots, int turn, const uint8 *readings) {
  uint16 vendored = readings[slots[turn]];
  if (!Live() || link_magic_consumption != kHalf || !DialogueLineExists(kQuarterMagicMsg_Fortune)) return vendored;
  int place = 0;
  while (place < kReadings && slots[place] <= kReadingBeforeHint) place++;
  if (turn < place) return vendored;
  return turn == place ? kQuarterMagicMsg_Fortune : readings[slots[turn - 1]];
}

// Whether the magic bat stays away (sprite_main.c, his wait for the powder): |vendored|, and always
// at a quarter, which his gift of a half would undo.
bool GameHook_BatVisitTaken(bool vendored) {
  return vendored || AtQuarter();
}

// The cost of row |item| of the cost table (capacity_profile.c): |cost|, or the lamp's true quarter.
uint8 CutQuarterMagic_Cost(uint8 item, uint8 cost) {
  return item == kLampCost && AtQuarter() ? kLampQuarterCost : cost;
}

// The frames between two units of the cape's drain (item_power.c): |frames|, or a true quarter's.
uint8 CutQuarterMagic_CapeFrames(uint8 frames) {
  return AtQuarter() ? kCapeQuarterFrames : frames;
}

static uint8 *Bg3Tile(int tile) {
  return (uint8 *)&g_zenv.vram[kBg3TileWords + tile * kTileWords];
}

// Frame end (GameHook_ModuleFrameEnd): keeps the label's digit in step with the level.
void CutQuarterMagic_FrameEnd(void) {
  if (g_zenv.vram == NULL) return;
  uint8 *middle = Bg3Tile(kLabelMiddleTile);
  uint8 *right = Bg3Tile(kLabelRightTile);
  bool quarter = AtQuarter();
  for (int i = 0; i < countof(kLabelArts); i++) {
    const LabelTiles *from = quarter ? &kLabelArts[i].half : &kLabelArts[i].quarter;
    const LabelTiles *to = quarter ? &kLabelArts[i].quarter : &kLabelArts[i].half;
    if (memcmp(middle, from->middle, kTileBytes) != 0 || memcmp(right, from->right, kTileBytes) != 0) continue;
    memcpy(middle, to->middle, kTileBytes);
    memcpy(right, to->right, kTileBytes);
    return;
  }
}
