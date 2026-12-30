/* @layer core-game-hooks @kind native */
// What the game's own world map would show now, for a world map the host draws: where the player is, the
// marks of the story, the mirror's way back and the places the bird flies to.
//
// The rules are WorldMap_HandleSprites' (messaging.c): a mark belongs to the story stage, a done prize
// has none, and nothing shows once the hole of the pyramid is open. Shuffled prizes and moved entrances
// speak through the hooks of map_prize_marks.c and map_moved_marks.c. The positions are a copy of the
// game's tables, which are private to messaging.c.
//
// Gate: kFeatures2_MapMemory, the switch of the host's maps. Reads only.
#include "game_hooks_internal.h"
#include "moved_entrances.h"
#include "story_events.h"
#include "flight/flight.h"

enum {
  kStageCount = 9,
  kMarkCount = 7,
  kFirstMarkSprite = 14,
  kStage_Pendants = 3,
  kStage_Crystals = 7,
  kStage_FirstDark = 6,
  kNowhere = 0x8000,
  kPyramidArea = 0x5b,
  kPyramidOpen = 0x20,
  kMirrorSlot = 15,
  kBirdPlaces = 8,
  kOriginalOffer = 0xff,  // the eight places of the Light World
  kFirstSpecialArea = 0x80,
  kDarkAreas = 0x40,
};

enum { kSign_Spot,
       kSign_GreenPendant,
       kSign_RedPendant,
       kSign_BluePendant,
       kSign_Crystal,
       kSign_Sword,
       kSign_Tower };

enum { kTile_Pendant = 0x60,
       kTile_Sword = 0x62,
       kTile_Crystal = 0x64,
       kTile_Tower = 0x66,
       kFlags_Green = 0x38,
       kFlags_Red = 0x32 };

typedef struct {
  uint16 x, y, picture;  // picture: tile in the high byte, flags in the low one, 0 for the blinking spot
} StageMark;

static const StageMark kFirstMark[kStageCount] = {
  {0x7ff, 0x730, 0},
  {0x2c0, 0x6a0, 0},
  {0xd00, 0x710, 0},
  {0xf31, 0x620, 0x6038},
  {0x06d, 0x070, 0x6234},
  {0x7e0, 0x640, 0x6632},
  {0xf40, 0x620, 0x6434},
  {0xf40, 0x620, 0x6434},
  {0x8dc, 0x030, 0x6632},
};
static const StageMark kMorePendants[kMarkCount - 1] = {
  {0x8d0, 0x080, 0x6032},
  {0x108, 0xd70, 0x6034},
  {0x06d, 0x070, 0x6234},
  {kNowhere, 0, 0},
  {kNowhere, 0, 0},
  {kNowhere, 0, 0},
};
static const StageMark kMoreCrystals[kMarkCount - 1] = {
  {0x082, 0x0b0, 0x6434},
  {0xf11, 0x103, 0x6434},
  {0x1d0, 0x780, 0x6434},
  {0x100, 0xca0, 0x6434},
  {0xca0, 0xda0, 0x6434},
  {0x759, 0xed0, 0x6434},
};
static const uint16 kBirdX[kBirdPlaces] = {0x680, 0xccf, 0x210, 0x8b8, 0xf30, 0x070, 0x770, 0xef0};
static const uint16 kBirdY[kBirdPlaces] = {0x35b, 0x598, 0x7c0, 0xb20, 0xb50, 0xfb0, 0xf30, 0xf80};

// The number the game puts on a crystal's mark, and the order a stage's marks are meant to be done in.
static const uint8 kNumberOfMark[kMarkCount] = {1, 3, 7, 4, 6, 5, 2};
static const uint8 kPendantOrder[kMarkCount] = {1, 3, 2, 4, 5, 6, 7};

static const uint8 kPendantBit[3] = {4, 1, 2};
static const uint8 kCrystalBit[kMarkCount] = {2, 0x40, 8, 0x20, 1, 4, 0x10};

static StageMark MarkOf(int stage, int mark) {
  static const StageMark none = {kNowhere, 0, 0};
  if (mark == 0) return kFirstMark[stage];
  if (stage == kStage_Pendants) return kMorePendants[mark - 1];
  return stage == kStage_Crystals ? kMoreCrystals[mark - 1] : none;
}

static bool MarkDone(int stage, int mark) {
  if (MapMark_IsUnknown(mark)) return true;
  if (stage == kStage_Pendants && mark < 3) return GameHook_MapMarkDone(mark, (link_which_pendants & kPendantBit[mark]) != 0);
  return stage == kStage_Crystals && GameHook_MapMarkDone(mark, (link_has_crystals & kCrystalBit[mark]) != 0);
}

static uint8 SignOf(uint8 tile, uint8 flags) {
  switch (tile) {
    case kTile_Pendant: return flags == kFlags_Green ? kSign_GreenPendant : flags == kFlags_Red ? kSign_RedPendant
                                                                                                : kSign_BluePendant;
    case kTile_Sword: return kSign_Sword;
    case kTile_Crystal: return kSign_Crystal;
    case kTile_Tower: return kSign_Tower;
    default: return kSign_Spot;
  }
}

static int OrderOf(int stage, int mark) {
  return stage == kStage_Crystals ? kNumberOfMark[mark] : kPendantOrder[mark];
}

static bool MarkStands(int stage, int mark) {
  return MarkOf(stage, mark).x < kNowhere && !MarkDone(stage, mark);
}

static int NextMark(int stage) {
  int next = -1;
  for (int i = 0; i < kMarkCount; i++)
    if (MarkStands(stage, i) && (next < 0 || OrderOf(stage, i) < OrderOf(stage, next))) next = i;
  return next;
}

static void PutMarks(BufW *b) {
  int stage = savegame_map_icons_indicator;
  bool shows = stage < kStageCount && !(save_ow_event_info[kPyramidArea] & kPyramidOpen);
  int count_at = b->at;
  BufW_U8(b, 0);
  int next = shows ? NextMark(stage) : -1;
  for (int i = 0; shows && i < kMarkCount; i++) {
    if (!MarkStands(stage, i)) continue;
    StageMark mark = MarkOf(stage, i);
    bool dark = stage >= kStage_FirstDark;
    MapMark_FindDoor(i, &mark.x, &mark.y, &dark);
    int sprite = kFirstMarkSprite - i;
    uint8 flags = (uint8)mark.picture, tile = mark.picture >> 8;
    uint8 big = 0;
    if (tile) GameHook_MapMarkIsNumber(&sprite, &big, &flags, &tile, false);
    uint8 sign = SignOf(tile, flags);
    b->p[count_at]++;
    BufW_U16(b, mark.x);
    BufW_U16(b, mark.y);
    BufW_U8(b, sign);
    BufW_U8(b, sign == kSign_Crystal ? kNumberOfMark[kFirstMarkSprite - sprite] : 0);
    BufW_U8(b, i == next);
    BufW_U8(b, dark);
  }
}

static void PutPlace(BufW *b, bool known, bool dark, uint16 x, uint16 y) {
  BufW_U8(b, known);
  BufW_U8(b, dark);
  BufW_U16(b, x);
  BufW_U16(b, y);
}

// Outdoors his own place, in a special area the one he left the world from, indoors the door he came in by.
// Not known after a file that starts indoors: the host then takes the entrance.
static void PutHero(BufW *b) {
  if (player_is_indoors) {
    bool known = (link_x_coord_exit | link_y_coord_exit) != 0 && overworld_screen_index_exit < kFirstSpecialArea;
    PutPlace(b, known, (overworld_screen_index_exit & kDarkAreas) != 0, link_x_coord_exit, link_y_coord_exit);
  } else if (BYTE(overworld_screen_index) >= kFirstSpecialArea) {
    PutPlace(b, true, savegame_is_darkworld != 0, link_x_coord_spexit, link_y_coord_spexit);
  } else {
    PutPlace(b, true, (overworld_screen_index & kDarkAreas) != 0, link_x_coord, link_y_coord);
  }
}

static bool BirdComesHere(void) {
  if (!Flight_On()) return BYTE(overworld_screen_index) < kDarkAreas;
  bool rabbit = link_is_bunny_mirror && !GameHook_RabbitCallsBird(kFlight_FluteSlot);
  return BYTE(overworld_screen_index) < kFirstSpecialArea && !rabbit && Flight_Offered() != 0;
}

static bool BirdCalls(void) {
  return !player_is_indoors && BirdComesHere() && link_item_flute >= 2 && GameHook_StoryGate(kGate_FluteBird, link_item_flute != 2);
}

// Layout, little endian: the hero's place (u8 known, u8 dark, u16 x, u16 y), the mirror's way back in the
// same form, u8 the bird comes, 8 places (u16 x, u16 y), u16 the offered ones (bits 8 to 15 are the same
// places in the dark world), the sword's place while it wins the seed, u8 count and per mark u16 x, u16 y,
// u8 sign, u8 number or 0, u8 next, u8 in the dark world. 0 while the gate is clear.
EMSCRIPTEN_KEEPALIVE
int WasmWorldMapFacts(void) {
  static uint8 buf[12 + 1 + kBirdPlaces * 4 + 2 + 6 + 1 + kMarkCount * 8];
  if (!(enhanced_features2 & kFeatures2_MapMemory)) return 0;
  BufW b = BufW_Init(buf);
  PutHero(&b);
  uint16 x = bird_travel_x_hi[kMirrorSlot] << 8 | bird_travel_x_lo[kMirrorSlot];
  uint16 y = bird_travel_y_hi[kMirrorSlot] << 8 | bird_travel_y_lo[kMirrorSlot];
  PutPlace(&b, (x | y) != 0 && !savegame_is_darkworld, false, x, y);
  BufW_U8(&b, BirdCalls());
  for (int i = 0; i < kBirdPlaces; i++) {
    BufW_U16(&b, kBirdX[i]);
    BufW_U16(&b, kBirdY[i]);
  }
  BufW_U16(&b, Flight_On() ? Flight_Offered() : kOriginalOffer);
  uint16 sword_x = 0, sword_y = 0;
  bool sword = GameHook_MapSwordGoal(&sword_x, &sword_y);
  PutPlace(&b, sword, false, sword_x, sword_y);
  PutMarks(&b);
  return (int)buf;
}
