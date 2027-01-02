/* @layer core-game-hooks @kind native */
/**
 * The colors of Link's hands and of the rabbit's clothes.
 *
 * On the handheld the color of the gloves goes to an entry that no part of Link uses (ROM 0x08130336 writes
 * 0x020009fa, his own row stands at 0x02000ae0), so his hands stay as they are. The rabbit there wears the
 * color of the mail: his row and Link's differ in the clothes and in three tints of the fur.
 */
#include "look_parts.h"
#include "handheld.h"

#include "player_colors.h"
#include "src/assets.h"
#include "src/load_gfx.h"
#include "src/variables.h"

enum {
  kLinkRow = 0xf1,  // the first color of his row, after the transparent one
  kHand = 12,
  kFirstCloth = 8,
  kLastCloth = 11,
  kBunnyOutfit = 3,
  kMails = 3,
};

static int Channel(uint16 color, int c) { return color >> (c * 5) & 31; }

// |color| as far through the fade as the entry is: |rest| is its color at rest, |shown| the one on screen.
static uint16 Faded(uint16 color, uint16 rest, uint16 shown) {
  if (rest == shown) return color;
  uint16 faded = 0;
  for (int c = 0; c < 3; c++) {
    int from = Channel(rest, c), level = Channel(shown, c), wanted = Channel(color, c);
    int now = from == 0 ? level : level <= from ? wanted * level / from
                                                : 31 - (31 - wanted) * (31 - level) / (31 - from == 0 ? 1 : 31 - from);
    faded |= (uint16)((now > 31 ? 31 : now) << (c * 5));
  }
  return faded;
}

static void Recolor(Ppu *ppu, int place, int outfit) {
  int entry = kLinkRow + place;
  uint16 color = PlayerSprite_OutfitColors(outfit)[place];
  ppu->cgram[entry] = Faded(kPalette_ArmorAndGloves[outfit * 15 + place], aux_palette_buffer[entry], ppu->cgram[entry]);
  if (ppu->playerPalActive) ppu->cgram[kPpuPlayerPalBase + 1 + place] = color;
}

void LookColors_Apply(Ppu *ppu) {
  int mail = link_armor < kMails ? link_armor : 0;
  if (Handheld(kHandheld_PlainHands) && link_item_gloves != 0 && !link_electrocute_on_touch)
    Recolor(ppu, kHand, link_is_bunny_mirror ? kBunnyOutfit : mail);
  if (!Handheld(kHandheld_BunnyKeepsMail) || !link_is_bunny_mirror) return;
  for (int place = kFirstCloth; place <= kLastCloth; place++) Recolor(ppu, place, mail);
}
