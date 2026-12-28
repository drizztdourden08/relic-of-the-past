/* @layer core-game-hooks @kind native */
/**
 * The person who guards the extra dungeon's first room, and the dungeon's name on entry.
 *
 * The cartridge gives him an entity type the base game has no routine for. The import files
 * his spawn record under the engine type of the person who sells a story for Rupees, whose
 * routine this replaces inside the dungeon: no room of the dungeon holds that person. His
 * property bytes, messages and drawn parts all come from the cartridge.
 *
 * He stands in the one gap of the room's block row and blocks it. Asked, he takes his price
 * and lets the player pass by vanishing in a blast.
 *
 * How the way opens is this port's own rule, in place of the cartridge's. The cartridge takes
 * its price from everyone and lets through only a player who finished the base game on the
 * file and also holds a finished Four Swords game, and it forgets him between visits. Here the
 * cartridge's price is asked of a finished file and a higher one of any other, everyone who
 * pays goes in, and once paid he never stands there again on that file.
 */
#include "gba_alttp_internal.h"

#include <emscripten.h>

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
  kThanksText = 3,
  kStateAsk = 0,
  kStateAnswer = 1,
  kStateLeave = 2,
  kTalkedBit = 0x100,
  kNeverFinished = 0xffff,
  /* Asked of a file the base game was never finished on. Not a cartridge value. */
  kUnfinishedPrice = 200,
  kFirstModuleInPlay = 6,
  kAttractModule = 0x14,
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

static uint16 Price(const uint8 *record) {
  return death_var2 == kNeverFinished ? kUnfinishedPrice : record[kPriceByte];
}

static bool PayPrice(uint16 price) {
  if (link_rupees_goal < price)
    return false;
  link_rupees_goal -= price;
  return true;
}

bool GbaAlttpGatekeeperOffer(uint16 *entry, int *named_price, int *asked_price) {
  const uint8 *record = Gatekeeper();
  if (record == NULL)
    return false;
  *entry = TextOf(record, kOfferText);
  *named_price = record[kPriceByte];
  *asked_price = Price(record);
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
  if (choice_in_multiselect_box != 0 || !PayPrice(Price(record))) {
    Sprite_ShowMessageUnconditional(TextOf(record, kRefuseText));
    sprite_ai_state[k] = kStateAsk;
    return;
  }
  Sprite_ShowMessageUnconditional(TextOf(record, kThanksText));
  sprite_ai_state[k] = kStateLeave;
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
  // Paid on this file, he is gone for good. Reached from inside the dungeon he is gone too:
  // the player stands north of his spot.
  if (GbaAlttp_PalaceFileFlag(kGbaPalaceFlagGatePaid) || (int16)(Sprite_GetY(k) - link_y_coord) > 0) {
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
  // The way was opened from outside while he stood here: he leaves the same way.
  if (GbaAlttp_PalaceFileFlag(kGbaPalaceFlagGatePaid))
    sprite_ai_state[k] = kStateLeave;
  switch (sprite_ai_state[k]) {
  case kStateAsk:
    if (Sprite_ShowSolicitedMessage(k, TextOf(record, kOfferText)) & kTalkedBit)
      sprite_ai_state[k] = kStateAnswer;
    break;
  case kStateAnswer:
    Answer(k, record);
    break;
  case kStateLeave:
    GbaAlttp_SetPalaceFileFlag(kGbaPalaceFlagGatePaid, true);
    Sprite_SpawnSuperficialBombBlast(k);
    sprite_state[k] = 0;
    break;
  }
  return true;
}

// The per-file words hold a real file only once one is loaded: the title and the file screens
// still show what the last file left behind.
static bool FileInPlay(void) {
  return main_module_index >= kFirstModuleInPlay && main_module_index != kAttractModule;
}

EMSCRIPTEN_KEEPALIVE
int WasmGetPalaceGateOpen(void) {
  return FileInPlay() && GbaAlttp_PalaceFileFlag(kGbaPalaceFlagGatePaid);
}

EMSCRIPTEN_KEEPALIVE
int WasmSetPalaceGateOpen(int open) {
  if (!GbaAlttp_IsAvailable() || !GbaAlttp_IsExtraDungeonEnabled() || !FileInPlay())
    return 0;
  GbaAlttp_SetPalaceFileFlag(kGbaPalaceFlagGatePaid, open != 0);
  return 1;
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
