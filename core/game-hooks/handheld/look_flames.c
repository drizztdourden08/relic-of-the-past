/* @layer core-game-hooks @kind native */
// The fire of the Kodongos in a dark room. Its row of colors is one the darkness never reaches, so the
// original shows it all over the room. Here it is drawn as a row that the darkness does reach, with the
// same colors: it shows in the cone of the Lamp and in the light of a torch. The app's own light leaves such
// a flame out of its lights (light_scene_cast.c), because what gives light is never dark there.
#include "look_parts.h"
#include "handheld.h"
#include "looks.h"

#include "src/variables.h"

enum { kReachedByDarkness = 0x800,
       kSpriteRows = 0x80,
       kSprite_KodongoFire = 0x87 };

bool LookFlames_IsInTheDark(uint8 sprite_type) {
  return sprite_type == kSprite_KodongoFire && Handheld(kHandheld_FlamesInLampOnly) && player_is_indoors && dung_want_lights_out;
}

void LookFlames_Apply(Ppu *ppu) {
  if (!Handheld(kHandheld_FlamesInLampOnly)) return;
  for (int i = 0; i < kLook_OamSlots; i++) {
    const LookEntry *entry = LookWatch_Entry(ppu, i);
    uint16 look = ppu->oam[i * 2 + 1];
    if (entry == NULL || !(entry->marks & kLookMark_Flame) || (look & kReachedByDarkness)) continue;
    if (!Looks_TakeBank(ppu, kLook_FlameBank)) return;
    memcpy(&ppu->cgram[kPpuReplacePalBase + kLook_FlameBank * 16], &ppu->cgram[kSpriteRows + (look >> 9 & 7) * 16], 32);
    ppu->oamReplaceBank[i] = kLook_FlameBank;
    ppu->oam[i * 2 + 1] = look | kReachedByDarkness;
  }
}
