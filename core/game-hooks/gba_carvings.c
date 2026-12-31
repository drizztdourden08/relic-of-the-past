/* @layer core-game-hooks @kind native */
/**
 * The wooden carvings the riddle quest leaves in the player's own house.
 *
 * Three of the quest's riddles are thanked with a carving. The cartridge puts one more
 * sprite in the sprite list of the player's house, which stands a carving there for each of
 * those riddles already answered and then removes itself. The import files it under the
 * engine type the gatekeeper also borrows, and the carvings it stands keep that type, so in
 * this one room every sprite of the type is part of this file.
 *
 * A carving can be lifted and thrown, and falls and bounces the way a dropped item does.
 * Magic Powder on it changes its look: plain wood, then glittering wood, then coloured, and
 * from there between two coloured poses. The sprite record, the thresholds, the places, the
 * parts and the tiles all come from the cartridge.
 *
 * The wood has its own colour row on the cartridge, which the base game has no free row for.
 * The upper half of one sprite row holds nothing in this room, so the import squeezes the
 * wood's colours into that half and the wooden tiles are written with those colour numbers.
 */
#include "gba_alttp_internal.h"
#include "handheld/riddle_file.h"

#include <string.h>

#include "src/misc.h"
#include "src/sprite.h"
#include "src/sprite_main.h"
#include "src/variables.h"

enum {
  kRecordEntry = 0,
  kColoursEntry = 1,
  kFirstPictureEntry = 2,
  kPropertyBytes = 2,
  kFlags3Byte = kPropertyBytes + 3,
  kShadowFlag = 0x10,
  kAboveRiddles = 10,
  kOffsets = 13,
  kWoodPaletteByte = 19,
  kWoodFirstColourByte = 20,
  kRecordBytes = 21,
  kCarvingCount = 3,
  kPicturePartCount = 1,
  kPictureParts = 2,
  kPartSize = 5,
  kPartFlagsByte = 3,
  kMaxParts = 4,
  kTileBytes = 32,
  kTileRecord = 1 + kTileBytes,
  kSpritePageVram = 0x5000,
  kTileWords = 16,
  kFirstSpriteRow = 8,
  kRowColours = 16,
  /* The routine borrows the type; nothing else in this room uses it. */
  kCarvingHostType = 0x28,
  kLookGlittering = 1,
  kLastLook = 3,
  kLookFrames = 0x40,
  kSlowestBounce = 9,
};

static const uint8 *CarvingsHere(void) {
  if (!GbaAlttpQuestOn() || !player_is_indoors)
    return NULL;
  MemBlk record = FindIndexInMemblk(GbaAlttpAsset(kGbaAssetCarvings), kRecordEntry);
  if (record.size < kRecordBytes || dungeon_room_index != (record.ptr[0] | record.ptr[1] << 8))
    return NULL;
  return record.ptr;
}

static void ShowWoodColours(const uint8 *record) {
  MemBlk colours = FindIndexInMemblk(GbaAlttpAsset(kGbaAssetCarvings), kColoursEntry);
  int first = (kFirstSpriteRow + record[kWoodPaletteByte]) * kRowColours + record[kWoodFirstColourByte];
  if (memcmp(aux_palette_buffer + first, colours.ptr, colours.size) == 0)
    return;
  memcpy(aux_palette_buffer + first, colours.ptr, colours.size);
  memcpy(main_palette_buffer + first, colours.ptr, colours.size);
  flag_update_cgram_in_nmi++;
}

static void LoadTiles(const uint8 *tiles, const uint8 *end) {
  for (; tiles + kTileRecord <= end; tiles += kTileRecord) {
    uint16 *slot = &g_zenv.vram[kSpritePageVram + tiles[0] * kTileWords];
    if (memcmp(slot, tiles + 1, kTileBytes) != 0)
      memcpy(slot, tiles + 1, kTileBytes);
  }
}

static void Draw(int k) {
  int look = sprite_A[k], which = sprite_ai_state[k];
  MemBlk picture = FindIndexInMemblk(GbaAlttpAsset(kGbaAssetCarvings), kFirstPictureEntry + look * kCarvingCount + which);
  uint8 parts[kMaxParts * kPartSize];
  int count = picture.size >= kPictureParts ? picture.ptr[kPicturePartCount] : 0;
  if (count == 0 || count > kMaxParts)
    return;
  memcpy(parts, picture.ptr + kPictureParts, count * kPartSize);
  // The drawing routine mixes a sprite's own colour bits into each part. They are taken out
  // here because the picture names its colour row itself.
  uint8 colour = (picture.ptr[0] << 1) ^ (sprite_oam_flags[k] & 0xf);
  for (int i = 0; i < count; i++)
    parts[i * kPartSize + kPartFlagsByte] ^= colour;
  LoadTiles(picture.ptr + kPictureParts + count * kPartSize, picture.ptr + picture.size);
  GbaAlttpPersonDraw(k, parts, count);
  if (look == kLookGlittering && ((frame_counter ^ k) & 0xf) == 0) {
    int x = (GetRandomNumber() & 0xf) - 4;
    int y = (GetRandomNumber() & 0xf) - 4;
    Sprite_GarnishSpawn_Sparkle(k, x, y);
  }
}

static void ChangeLook(int k) {
  if (sprite_delay_aux1[k] == 1)
    sprite_head_dir[k] = 0;
  if (sprite_head_dir[k] == 0 || sprite_delay_aux1[k] != 0)
    return;
  sprite_A[k] += sprite_A[k] < kLastLook ? 1 : -1;
  sprite_delay_aux1[k] = kLookFrames;
}

static void Land(int k) {
  uint8 bounce = (uint8)-sprite_z_vel[k] >> 1;
  sprite_z[k] = 0;
  sprite_x_vel[k] = (int8)sprite_x_vel[k] >> 1;
  sprite_y_vel[k] = (int8)sprite_y_vel[k] >> 1;
  sprite_z_vel[k] = bounce;
  if (bounce < kSlowestBounce)
    sprite_z_vel[k] = sprite_x_vel[k] = sprite_y_vel[k] = 0;
}

static void Fall(int k) {
  Sprite_MoveZ(k);
  Sprite_MoveXY(k);
  if (sprite_delay_aux3[k] == 0) {
    Sprite_CheckTileCollision(k);
    Sprite_BounceOffWall(k);
  }
  sprite_z_vel[k] -= 2;
  if (sign8(sprite_z[k]))
    Land(k);
}

static void Stand(int k, const uint8 *record, int which) {
  SpriteSpawnInfo info;
  int j = Sprite_SpawnDynamically(k, kCarvingHostType, &info);
  if (j < 0)
    return;
  info.r0_x += (int8)record[kOffsets + which * 2];
  info.r2_y += (int8)record[kOffsets + which * 2 + 1];
  Sprite_SetSpawnedCoordinates(j, &info);
  GbaAlttpApplyProperties(j, record + kPropertyBytes);
  sprite_ai_state[j] = which;
}

bool GbaAlttpCarvingsPrep(int k) {
  const uint8 *record = CarvingsHere();
  if (record == NULL)
    return false;
  int riddle = RiddleFile_Current();
  for (int which = kCarvingCount - 1; which >= 0; which--) {
    if (riddle > record[kAboveRiddles + which])
      Stand(k, record, which);
  }
  sprite_state[k] = 0;
  return true;
}

bool GbaAlttpCarvingsMain(int k) {
  const uint8 *record = CarvingsHere();
  if (record == NULL)
    return false;
  ShowWoodColours(record);
  Draw(k);
  ChangeLook(k);
  if (Sprite_ReturnIfInactive(k))
    return true;
  // A throw puts the shadow back from the borrowed type, which has none.
  sprite_flags3[k] |= record[kFlags3Byte] & kShadowFlag;
  Sprite_ReturnIfLiftedPermissive(k);
  Fall(k);
  return true;
}

bool GbaAlttp_CarvingPowdered(int k) {
  if (sprite_type[k] != kCarvingHostType || CarvingsHere() == NULL)
    return false;
  if (sprite_head_dir[k] == 0) {
    sprite_head_dir[k] = 1;
    Sprite_SpawnPoofGarnish(k);
  }
  return true;
}
