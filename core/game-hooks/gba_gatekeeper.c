/* @layer core-game-hooks @kind native */
/**
 * The person who guards the extra dungeon's first room, and the dungeon's name on entry.
 *
 * The cartridge gives him an entity type the base game has no routine for. The import files
 * his spawn record under the engine type of the person who sells a story for Rupees, whose
 * routine this replaces inside the dungeon: no room of the dungeon holds that person. His
 * property bytes, price, messages and drawn parts all come from the cartridge.
 *
 * He stands in the one gap of the room's block row and blocks it. Asked, he takes the price,
 * and then either sends the player away or lets him pass by vanishing in a blast. The
 * cartridge lets a player pass when the base game was finished on the file AND a finished
 * Four Swords game is on the cartridge. This port has no Four Swords save, so only the
 * first half is asked.
 */
#include "gba_alttp_internal.h"

#include "src/misc.h"
#include "src/sprite.h"
#include "src/sprite_main.h"
#include "src/variables.h"

enum {
  kPropertyBytes = 1,
  kNudgeByte = 9,
  kPriceByte = 10,
  kPartCountByte = 11,
  kTextWords = 12,
  kPartBytes = 20,
  kPartSize = 5,
  kMaxParts = 4,
  kOfferText = 0,
  kRefuseText = 1,
  kNotHeroText = 2,
  kHeroText = 3,
  kStateAsk = 0,
  kStateAnswer = 1,
  kStateLeave = 2,
  kTalkedBit = 0x100,
  kNeverFinished = 0xffff,
};

static const uint8 *Gatekeeper(void) {
  if (!GbaAlttp_IsPalaceActive())
    return NULL;
  MemBlk record = GbaAlttpAsset(kGbaAssetGatekeeper);
  if (record.size < kPartBytes || record.size < (size_t)kPartBytes + record.ptr[kPartCountByte] * kPartSize)
    return NULL;
  return record.ptr;
}

static uint16 TextOf(const uint8 *record, int which) {
  const uint8 *word = record + kTextWords + which * 2;
  return (uint16)(word[0] | word[1] << 8);
}

static bool PayPrice(uint8 price) {
  if (link_rupees_goal < price)
    return false;
  link_rupees_goal -= price;
  return true;
}

static void Draw(int k, const uint8 *record) {
  DrawMultipleData parts[kMaxParts];
  int count = record[kPartCountByte] < kMaxParts ? record[kPartCountByte] : kMaxParts;
  if (count == 0)
    return;
  for (int i = 0; i < count; i++) {
    const uint8 *part = record + kPartBytes + i * kPartSize;
    parts[i].x = (int8)part[0];
    parts[i].y = (int8)part[1];
    parts[i].char_flags = (uint16)(part[2] | part[3] << 8);
    parts[i].ext = part[4];
  }
  PrepOamCoordsRet info;
  Sprite_DrawMultiplePlayerDeferred(k, parts, count, &info);
  SpriteDraw_Shadow(k, &info);
}

static void Answer(int k, const uint8 *record) {
  sprite_ai_state[k] = kStateAsk;
  if (choice_in_multiselect_box != 0 || !PayPrice(record[kPriceByte])) {
    Sprite_ShowMessageUnconditional(TextOf(record, kRefuseText));
  } else if (death_var2 == kNeverFinished) {
    Sprite_ShowMessageUnconditional(TextOf(record, kNotHeroText));
  } else {
    Sprite_ShowMessageUnconditional(TextOf(record, kHeroText));
    sprite_ai_state[k] = kStateLeave;
  }
}

bool GbaAlttp_GatekeeperPrep(int k) {
  const uint8 *record = Gatekeeper();
  if (record == NULL)
    return false;
  const uint8 *property = record + kPropertyBytes;
  sprite_flags2[k] = property[0];
  sprite_health[k] = property[1];
  sprite_bump_damage[k] = property[2];
  sprite_flags3[k] = property[3];
  sprite_oam_flags[k] = property[3] & 0xf;
  sprite_flags4[k] = property[4];
  sprite_flags[k] = property[5];
  sprite_flags5[k] = property[6];
  sprite_defl_bits[k] = property[7];
  // Reached from inside the dungeon, he is already gone: the player stands north of his spot.
  if ((int16)(Sprite_GetY(k) - link_y_coord) > 0) {
    sprite_state[k] = 0;
    return true;
  }
  sprite_ignore_projectile[k]++;
  Sprite_SetX(k, Sprite_GetX(k) + record[kNudgeByte]);
  return true;
}

bool GbaAlttp_GatekeeperMain(int k) {
  const uint8 *record = Gatekeeper();
  if (record == NULL)
    return false;
  Draw(k, record);
  if (Sprite_ReturnIfInactive(k))
    return true;
  Sprite_BehaveAsBarrier(k);
  sprite_D[k] = sprite_head_dir[k] = Sprite_DirectionToFaceLink(k, NULL);
  switch (sprite_ai_state[k]) {
  case kStateAsk:
    if (Sprite_ShowSolicitedMessage(k, TextOf(record, kOfferText)) & kTalkedBit)
      sprite_ai_state[k] = kStateAnswer;
    break;
  case kStateAnswer:
    Answer(k, record);
    break;
  case kStateLeave:
    Sprite_SpawnSuperficialBombBlast(k);
    sprite_state[k] = 0;
    break;
  }
  return true;
}

void GbaAlttp_ShowNameCard(void) {
  if (!GbaAlttp_IsPalaceActive())
    return;
  MemBlk cards = GbaAlttpAsset(kGbaAssetNameCards);
  size_t count = cards.size / sizeof(uint16);
  if (count == 0)
    return;
  uint16 card = ((const uint16 *)cards.ptr)[count - 1];
  if (card == kNeverFinished)
    return;
  dialogue_message_index = card;
  Main_ShowTextMessage();
}
