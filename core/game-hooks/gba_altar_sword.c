/* @layer core-game-hooks @kind native */
/**
 * The sword on the altar of a boss room: the cartridge's sprite at 0x080D5084, put there by
 * its routine 0x080D5188.
 *
 * It is the engine's sprite type 0x62 with a picture and a rule of its own. The cartridge puts
 * it at 0x7E across in the player's half of the room and 0x6E down from the room's top, and
 * draws it as two sixteen pixel pieces of its sword sheet (0x0823482C, pieces at 0x08175098):
 * one eight left and eight up, one eight left and eight down. The player takes it by touching
 * it, facing down and pressing A, as the engine's own sword in the woods is taken. No text box
 * follows: the cartridge's four items have none.
 *
 * The cartridge shows the sword in its sprite colour row 9, which is the engine's row 1, and
 * each of the four swords has its own colours 9 to 15 of that row (0x083BF978). The room's own
 * seven colours are kept while a sword shows and put back afterwards.
 *
 * The eight tiles go to the second sprite page, into tiles no sprite of the four boss rooms
 * draws. They are written again every frame the sword is drawn.
 *
 * In a seed the item of the place stands there instead (standing_overrides.c), taken by the
 * same rule. One of the four swords of a seed is drawn as the cartridge draws it.
 *
 * The engine's screen shows a sprite one line below the line it is given, and the cartridge's
 * does not, so each piece is given the line above.
 */
#include "gba_sword_parts.h"

#include <string.h>

#include "game_hooks_internal.h"
#include "session_marks.h"
#include "src/misc.h"
#include "src/sprite.h"
#include "src/variables.h"

enum {
  kAltarType = 0x62,
  kAlive = 9,
  kSpawnFrom = 14,
  kAltarX = 0x7e,
  kAltarY = 0x6e,
  kFacingDown = 2,
  kButtonA = 0x80,
  kPieces = 2,
  kPieceBytes = 8,
  kPieceY = 2,
  kTiles = kPieces * kPieceBytes,
  kTileCount = 8,
  kTileBytes = 32,
  kColours = kTiles + kTileCount * kTileBytes,
  kSecondPage = 0x01,
  kPriority = 0x30,
  kSwordRow = 1,
  kBigPiece = 0x02,
  kLineAbove = 1,
  kFirstObjRow = 0x80,
  kOwnColours = 7,
  kItemX = -6,
  kItemY = 0,
};

#define altar_part(k) sprite_A[k]

// Where each tile goes, as a word address of the sprite tile memory: the four of the upper
// piece (tile 0x100 of the second page), then the four of the lower one (tile 0x102).
static const uint16 kTilePlaces[kTileCount] = {
  0x5000,
  0x5010,
  0x5100,
  0x5110,
  0x5020,
  0x5030,
  0x5120,
  0x5130,
};
static const uint8 kPieceTiles[kPieces] = {0x00, 0x02};

static uint16 s_room_colours[kOwnColours];
static uint16 s_shown_colours[kOwnColours];
static SESSION_MARK bool s_room_colours_kept;

static const uint8 *Record(void) {
  return GbaAlttpAsset(kGbaAssetAltarSword).ptr;
}

const uint8 *GbaAltarSword_Colours(int part) {
  return Record() + kColours + part * kSwordRowColours * sizeof(uint16);
}

static uint16 *RowColours(uint16 *buffer) {
  return buffer + kFirstObjRow + kSwordRow * kSwordRowColours + kSwordOwnFirst;
}

// While a door has faded the picture to black, the colours are only what the fade in works up to.
static void PutColours(const void *colours) {
  memcpy(RowColours(aux_palette_buffer), colours, sizeof(s_shown_colours));
  if (GbaAlttp_PictureIsFadedOut())
    memset(RowColours(main_palette_buffer), 0, sizeof(s_shown_colours));
  else
    memcpy(RowColours(main_palette_buffer), colours, sizeof(s_shown_colours));
  flag_update_cgram_in_nmi = 1;
}

static bool ShowsOurColours(const uint16 *buffer) {
  return s_room_colours_kept && memcmp(buffer, s_shown_colours, sizeof(s_shown_colours)) == 0;
}

// The buffer of the full colours is asked, since a fade changes the one on screen.
void GbaAltarSword_ShowColours(int part) {
  const uint8 *own = GbaAltarSword_Colours(part) + kSwordOwnFirst * sizeof(uint16);
  uint16 *shown = RowColours(aux_palette_buffer);
  if (!ShowsOurColours(shown)) {
    memcpy(s_room_colours, shown, sizeof(s_room_colours));
    s_room_colours_kept = true;
  } else if (memcmp(shown, own, sizeof(s_shown_colours)) == 0) {
    return;
  }
  memcpy(s_shown_colours, own, sizeof(s_shown_colours));
  PutColours(own);
}

static bool SwordStands(void) {
  if (GbaSwordParts_RoomPart() < 0)
    return false;
  for (int k = 0; k < 16; k++) {
    if (sprite_state[k] == kAlive && sprite_type[k] == kAltarType)
      return true;
  }
  return false;
}

// A row the engine loaded again since is the room's already and is left alone.
void GbaAltarSword_FrameEnd(bool sword_held_up) {
  if (!s_room_colours_kept || sword_held_up || SwordStands())
    return;
  if (ShowsOurColours(RowColours(aux_palette_buffer)))
    PutColours(s_room_colours);
  s_room_colours_kept = false;
}

void GbaAltarSword_Spawn(void) {
  int part = GbaSwordParts_RoomPart();
  if (part < 0 || GbaSwordParts_AltarEmptied(part) || SwordStands())
    return;
  SpriteSpawnInfo info;
  int j = Sprite_SpawnDynamicallyEx(0, kAltarType, &info, kSpawnFrom);
  if (j < 0)
    return;
  Sprite_SetX(j, (link_x_coord & 0xff00) | kAltarX);
  Sprite_SetY(j, byte_7E0FB1 << 8 | kAltarY);
  sprite_z[j] = 0;
  sprite_floor[j] = link_is_on_lower_level;
  sprite_D[j] = 0;
  altar_part(j) = part;
}

static void LoadTiles(void) {
  const uint8 *tiles = Record() + kTiles;
  for (int i = 0; i < kTileCount; i++)
    memcpy(&g_zenv.vram[kTilePlaces[i]], tiles + i * kTileBytes, kTileBytes);
}

static void DrawSword(int k, int part) {
  PrepOamCoordsRet info;
  if (Sprite_PrepOamCoordOrDoubleRet(k, &info))
    return;
  LoadTiles();
  GbaAltarSword_ShowColours(part);
  OamEnt *oam = GetOamCurPtr();
  uint8 flags = (info.flags & kPriority) | kSwordRow << 1 | kSecondPage;
  for (int i = 0; i < kPieces; i++) {
    const uint8 *piece = Record() + i * kPieceBytes;
    SetOamHelper0(oam + i, info.x + (int16)WORD(piece[0]),
                  info.y + (int16)WORD(piece[kPieceY]) - kLineAbove, kPieceTiles[i], flags, kBigPiece);
  }
}

// The middle of a sixteen pixel item on the middle of the sword's two pieces. While Link holds
// an item up the shared tiles are that item's, so the kept picture is drawn.
static void DrawSeedItem(int k, int item) {
  if (GameHook_HoldUpReceiptLive())
    GameHook_DrawSpriteArtFromMemo(k, item, kItemX, kItemY);
  else if (GameHook_DrawStandingOverrideAt(k, kItemX, kItemY))
    GameHook_MemoSpriteArt(k, item);
}

static void DrawWhatStands(int k) {
  int item = GameHook_StandingOverrideItem(k);
  if (item < 0)
    DrawSword(k, altar_part(k));
  else if (GbaAlttp_IsSwordPartGrantId((uint8)item))
    DrawSword(k, item - kSwordPartFirstId);
  else
    DrawSeedItem(k, item);
}

void GbaAltarSword_Run(int k) {
  DrawWhatStands(k);
  if (Sprite_CheckIfLinkIsBusy() || !Sprite_CheckDamageToLink_same_layer(k) || link_direction_facing != kFacingDown || !(filtered_joypad_L & kButtonA))
    return;
  sprite_state[k] = 0;
  GbaSwordParts_TakeFromAltar(k, altar_part(k));
}
