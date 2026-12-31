/* @layer core-game-hooks @kind native */
#include "gba_alttp_internal.h"
#include "handheld/outdoor_like_likes.h"

#include "src/sprite.h"
#include "src/variables.h"

/**
 * Sprite types the second cartridge added past the engine's last one.
 *
 * The engine's per-type tables stop at type 0xF2, and a sprite's type is one saved byte, so
 * an added type cannot get a table row of its own without changing what a save state holds.
 * Each added type borrows an engine type that no room of this dungeon uses (its host). The
 * room list keeps the cartridge's id, the loader swaps it for the host, and from then on
 * "a room of this dungeon, host type" is the added sprite. Nothing is kept outside the
 * engine's own sprite memory, and outside this dungeon the host is the engine's sprite. The one
 * exception is the shield eater, who can also live on one screen outdoors
 * (handheld/outdoor_like_likes.c).
 *
 * The property bytes of an added type come from the cartridge's own tables (the record
 * layout below, one record per type). The host only decides which damage row and which
 * death the engine applies, so pick a host whose rows equal the cartridge's.
 */
enum {
  kFirstAddedType = 0xf3,
  kOutdoorType = 0xf8,
  kRecordType = 0,
  kRecordFlags2,
  kRecordHealth,
  kRecordBumpDamage,
  kRecordFlags3,
  kRecordFlags4,
  kRecordFlags,
  kRecordFlags5,
  kRecordDeflBits,
  kRecordDamageClasses,
  kRecordBytes = kRecordDamageClasses + 16,
  kPieceCountBits = 0x1f,
  kSameClass = 0xff,
};

typedef struct HostedSprite {
  uint8 type;
  uint8 host;
  void (*init)(int k);
  void (*main)(int k);
} HostedSprite;

// 0xF6 is the dungeon's last boss. Its two functions are weak here so the file that owns the
// fight defines the real ones; the host is this row and nothing else.
// 0xF8 eats shields. Host 0xAA has the same damage row on the cartridge (0x0817D924 + type *
// 16) and already drops a stolen shield when it dies.
static const HostedSprite kHostedSprites[] = {
  {0xf6, 0xa9, GbaAlttp_Sprite_F6_Init, GbaAlttp_Sprite_F6_Main},
  {0xf8, 0xaa, GbaAlttp_LikeLike_Init, GbaAlttp_LikeLike_Main},
};

enum { kHostedSpriteCount = sizeof(kHostedSprites) / sizeof(kHostedSprites[0]) };

__attribute__((weak)) void GbaAlttp_Sprite_F6_Init(int k) {
  sprite_state[k] = 0;
}

__attribute__((weak)) void GbaAlttp_Sprite_F6_Main(int k) {
  sprite_state[k] = 0;
}

static bool HostingRoom(void) {
  return GbaAlttp_IsBankRoom(dungeon_room_index2) && GbaAlttpAsset(kGbaAssetHostedSprites).size != 0;
}

static const HostedSprite *HostedByHost(uint8 host) {
  for (int i = 0; i < kHostedSpriteCount; i++) {
    if (kHostedSprites[i].host == host)
      return &kHostedSprites[i];
  }
  return NULL;
}

static const uint8 *RecordOfType(int asset, uint8 type) {
  MemBlk all = GbaAlttpAsset(asset);
  for (size_t i = 0;; i++) {
    MemBlk record = FindIndexInMemblk(all, i);
    if (record.ptr == NULL || record.size < kRecordBytes)
      return NULL;
    if (record.ptr[kRecordType] == type)
      return record.ptr;
  }
}

const uint8 *GbaAlttp_HostedSpriteRecord(uint8 type) {
  return RecordOfType(kGbaAssetHostedSprites, type);
}

// The cartridge's row of an engine type that a room of this dungeon spawns. NULL outside the
// dungeon and for every other type, so the engine's own rows stay in force there.
static const uint8 *RoomSpriteRow(int k) {
  if (!player_is_indoors || !GbaAlttp_IsBankRoom(dungeon_room_index2))
    return NULL;
  return RecordOfType(kGbaAssetRoomSpriteRows, sprite_type[k]);
}

// After the engine copied a type's property rows. The low five bits of the second flags byte
// stay the engine's: they count the pieces the engine's draw routine writes, and the
// cartridge's count belongs to its own draw routine.
void GbaAlttp_ApplyRoomSpriteProperties(int k) {
  const uint8 *row = RoomSpriteRow(k);
  if (row == NULL)
    return;
  uint8 pieces = sprite_flags2[k] & kPieceCountBits;
  GbaAlttp_KeepHostedSpriteProperties(k, row);
  sprite_flags2[k] = (row[kRecordFlags2] & ~kPieceCountBits) | pieces;
  sprite_flags3[k] = row[kRecordFlags3];
  sprite_health[k] = row[kRecordHealth];
}

// The damage class the engine read for a hit on sprite k. The row holds kSameClass where the
// cartridge agrees with the engine, which also keeps the classes the engine rewrites in play.
uint8 GbaAlttp_RoomSpriteDamageClass(int k, uint8 engine_class) {
  const uint8 *row = RoomSpriteRow(k);
  if (row == NULL)
    return engine_class;
  uint8 cartridge_class = row[kRecordDamageClasses + (damage_type_determiner & 0xf)];
  return cartridge_class == kSameClass ? engine_class : cartridge_class;
}

// Everything the engine copies from its per-type rows when a sprite is prepared, except health.
void GbaAlttp_KeepHostedSpriteProperties(int k, const uint8 *record) {
  sprite_flags2[k] = record[kRecordFlags2];
  sprite_bump_damage[k] = record[kRecordBumpDamage];
  sprite_flags3[k] = (sprite_flags3[k] & 0x40) | (record[kRecordFlags3] & ~0x40);
  sprite_oam_flags[k] = (sprite_oam_flags[k] & 0xf0) | (record[kRecordFlags3] & 0xf);
  sprite_flags4[k] = record[kRecordFlags4];
  sprite_flags[k] = record[kRecordFlags];
  sprite_flags5[k] = record[kRecordFlags5];
  sprite_defl_bits[k] = record[kRecordDeflBits];
}

// Called with the type byte of a room list record. Returns it unchanged for every engine
// type and outside this dungeon.
uint8 GbaAlttp_HostSpriteType(uint8 type) {
  if (type < kFirstAddedType || !HostingRoom())
    return type;
  for (int i = 0; i < kHostedSpriteCount; i++) {
    if (kHostedSprites[i].type == type)
      return kHostedSprites[i].host;
  }
  return type;
}

static const HostedSprite *HostedSpriteAt(int k) {
  if (player_is_indoors ? !HostingRoom() : !OutdoorLikeLikes_Here())
    return NULL;
  const HostedSprite *hosted = HostedByHost(sprite_type[k]);
  return player_is_indoors || hosted == NULL || hosted->type == kOutdoorType ? hosted : NULL;
}

bool GbaAlttp_IsHostedSpriteType(int k, uint8 type) {
  const HostedSprite *hosted = HostedSpriteAt(k);
  return hosted != NULL && hosted->type == type;
}

// After the engine loaded the host's properties: put the cartridge's in their place and run
// the added type's own preparation. True means the host's preparation must not run.
bool GbaAlttp_InitHostedSprite(int k) {
  const HostedSprite *hosted = HostedSpriteAt(k);
  if (hosted == NULL)
    return false;
  const uint8 *record = GbaAlttp_HostedSpriteRecord(hosted->type);
  if (record == NULL) {
    sprite_state[k] = 0;
    return true;
  }
  sprite_flags3[k] = 0;
  GbaAlttp_KeepHostedSpriteProperties(k, record);
  sprite_health[k] = record[kRecordHealth];
  hosted->init(k);
  return true;
}

// True means the added type's own routine ran in place of the host's.
bool GbaAlttp_RunHostedSprite(int k) {
  const HostedSprite *hosted = HostedSpriteAt(k);
  if (hosted == NULL)
    return false;
  hosted->main(k);
  return true;
}
