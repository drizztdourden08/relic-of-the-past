/* @layer core-game-hooks @kind native */
// The goods of the bee and fairy shop, with the prices and pictures of the cartridge.
#ifndef BEE_SHOP_SHELVES_H
#define BEE_SHOP_SHELVES_H

#include "src/sprite.h"

enum {
  kShelfParts = 5,
  kGoodsPart = 3,
  kShelf_Bee = 0x0d,
  kShelf_Shown = 0x10,
  kShelf_Fairy = 0x11,
  kShelf_GoldenBee = 0x12,
  kHoldsFairy = 6,
  kHoldsBee = 7,
  kHoldsGoldenBee = 8,
};

/* The cartridge's own lines of the seller. */
enum {
  kText_Pride = 417,
  kText_SameBee = 418,
  kText_GoldenBeeSold = 419,
  kText_FairySold = 420,
};

typedef struct Shelf {
  uint8 subtype, price, contents;
  uint16 sold;
  DrawMultipleData parts[kShelfParts];
} Shelf;

static const Shelf kShelves[] = {
  {kShelf_Bee, 8, kHoldsBee, 0x16b,
   {{4, 16, 0x0232, 0}, {4, 16, 0x0232, 0}, {4, 16, 0x0232, 0}, {4, 8, 0x0ff4, 0}, {4, 11, 0x0338, 0}}},
  {kShelf_Shown, 0, 0, 0,
   {{4, 8, 0x0ff4, 0}, {4, 8, 0x0ff4, 0}, {4, 8, 0x0ff4, 0}, {4, 8, 0x0ff4, 0}, {4, 11, 0x0338, 0}}},
  {kShelf_Fairy, 77, kHoldsFairy, kText_FairySold,
   {{0, 16, 0x0223, 0}, {0, 16, 0x0223, 0}, {8, 16, 0x0223, 0}, {0, 0, 0x09ea, 2}, {4, 12, 0x0338, 0}}},
  {kShelf_GoldenBee, 88, kHoldsGoldenBee, kText_GoldenBeeSold,
   {{0, 16, 0x0232, 0}, {0, 16, 0x0232, 0}, {8, 16, 0x0232, 0}, {4, 8, 0x0ff4, 0}, {4, 11, 0x0338, 0}}},
};

#endif  // BEE_SHOP_SHELVES_H
