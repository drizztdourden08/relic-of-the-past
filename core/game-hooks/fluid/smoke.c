/* @layer core-game-hooks @kind native */
// The clouds that are on their way. A cloud shows a new picture every few frames, never one a frame: that is the pace
// of drawn smoke. The picture is made once, when its turn comes, and only while the cloud is in the scene.
#include "../game_hooks_internal.h"
#include "../other_players.h"
#include "../shown_area.h"
#include "../sprite_replace_table.h"
#include "smoke.h"
#include "smoke_cover.h"
#include "smoke_picture.h"

enum {
  kPictureFrames = 5,
  kEntryWords = 2,
  kLinkEntries = 12,
  kRowColors = 16,
  kStale = 0xff,
  kModule_Interface = 14,
  kInterface_Menu = 1,
  kInterface_Text = 2,
};

typedef struct KindTimes {
  uint8 covers, ends;
} KindTimes;

static const KindTimes kTimes[] = {[kSmoke_Gone] = {8, 40}, [kSmoke_Back] = {12, 44}, [kSmoke_Grow] = {5, 26}};

typedef struct Cloud {
  SmokeWish wish;
  int number;  // what Smoke_Start gave out, or kSmoke_None
  int age;
  uint8 step;  // the picture |pixels| holds
} Cloud;

static Cloud s_clouds[kSmoke_Max];
static uint8 s_pixels[kSmoke_Max][kSmoke_Side * kSmoke_Side];
static int s_count, s_given;

// From the outline to the brightest, as the game keeps its colors.
#define SMOKE_RGB(r, g, b) ((r) >> 3 | (g) >> 3 << 5 | (b) >> 3 << 10)
static const uint16 kSmokeIndoors[kSmoke_Colors] = {0, SMOKE_RGB(110, 110, 130), SMOKE_RGB(166, 166, 180), SMOKE_RGB(210, 210, 218), SMOKE_RGB(242, 242, 244)};
static const uint16 kSmokeLight[kSmoke_Colors] = {0, SMOKE_RGB(118, 112, 126), SMOKE_RGB(176, 170, 176), SMOKE_RGB(222, 217, 212), SMOKE_RGB(250, 247, 238)};
static const uint16 kSmokeDark[kSmoke_Colors] = {0, SMOKE_RGB(108, 92, 130), SMOKE_RGB(162, 146, 180), SMOKE_RGB(206, 194, 214), SMOKE_RGB(238, 230, 242)};
static uint16 s_colors[kRowColors];

// A number is given out once, so an old one never means the cloud that took its place.
static Cloud *CloudOf(int smoke) {
  Cloud *cloud = smoke < 0 ? NULL : &s_clouds[smoke % kSmoke_Max];
  return cloud != NULL && s_count != 0 && cloud->number == smoke ? cloud : NULL;
}

void Smoke_Clear(void) {
  for (int i = 0; i < kSmoke_Max; i++) s_clouds[i].number = kSmoke_None;
  s_count = 0;
}

int Smoke_Start(const SmokeWish *wish) {
  if (s_count == 0) Smoke_Clear();
  for (int i = 0; i < kSmoke_Max; i++) {
    if (s_clouds[i].number != kSmoke_None) continue;
    s_given = (s_given + 1) & 0xffffff;
    s_clouds[i] = (Cloud){.wish = *wish, .number = s_given * kSmoke_Max + i, .step = kStale};
    s_count++;
    return s_clouds[i].number;
  }
  return kSmoke_None;
}

bool Smoke_Covers(int smoke) {
  const Cloud *cloud = CloudOf(smoke);
  return cloud == NULL || cloud->age >= kTimes[cloud->wish.kind].covers;
}

bool Smoke_IsOver(int smoke) { return CloudOf(smoke) == NULL; }

void Smoke_Tick(int frames) {
  for (int i = 0; i < kSmoke_Max && s_count != 0; i++) {
    Cloud *cloud = &s_clouds[i];
    if (cloud->number == kSmoke_None) continue;
    cloud->age += frames;
    if (cloud->age < kTimes[cloud->wish.kind].ends) continue;
    cloud->number = kSmoke_None;
    s_count--;
  }
}

// Over a map or a black screen there is no scene for a cloud to stand in, though the game may stay in play.
bool Smoke_IsShown(void) {
  if (s_count == 0 || (player_is_indoors ? ShownRoom() : ShownArea()) < 0) return false;
  if (main_module_index == kModule_Interface) return submodule_index == kInterface_Menu || submodule_index == kInterface_Text;
  return main_module_index == MODULE_DUNGEON || main_module_index == MODULE_OVERWORLD;
}

static const uint8 *PictureOf(const Ppu *ppu, int index) {
  Cloud *cloud = &s_clouds[index];
  const SmokeWish *wish = &cloud->wish;
  const int step = IntMin(cloud->age / kPictureFrames, SmokePicture_Steps(wish->kind) - 1);
  if (cloud->step == step) return s_pixels[index];
  const SmokeShape shape = {.kind = wish->kind, .width = wish->width, .height = wish->height, .seed = wish->seed};
  SmokePicture_Draw(&shape, step, s_pixels[index]);
  SmokeCover_Mark(ppu, wish, s_pixels[index]);
  cloud->step = (uint8)step;
  return s_pixels[index];
}

static void MixColors(const Ppu *ppu, int row) {
  uint16 colors[kRowColors] = {0};
  memcpy(colors, player_is_indoors ? kSmokeIndoors : savegame_is_darkworld ? kSmokeDark
                                                                           : kSmokeLight,
         sizeof(kSmokeLight));
  ReplacePalette_Fill(s_colors, colors, row, true, ppu->cgram);
}

// The same order of floors as other_players.c: 0 and 3 are level, 2 above, 1 below.
static int FloorPriority(int floor) {
  static const uint8 kPriority[4] = {2, 1, 3, 2};
  return kPriority[floor & 3];
}

// Figures stand in the OAM where the game puts them, and a cloud goes in front of its own: before all of them, or right
// behind Link when the figure is close above him, or before those of the lower floor where the game sorts by floors.
// The rules are those of Sprite_TimersAndOam and Oam_AllocateDeferToPlayer.
static int PlaceInOrder(const SmokeWish *wish) {
  enum { kLowerFloorWords = 0x140 / 2 };
  const int right = (int16)(wish->x - 8 - link_x_coord), below = (int16)(wish->y - 16 - link_y_coord);
  const bool is_close = wish->floor == link_is_on_lower_level && right > -16 && right <= 16 && below > -32 && below <= 8;
  if (is_close) return ((sort_sprites_offset_into_oam_buffer >> 2) + kLinkEntries) * kEntryWords;
  return sort_sprites_setting && wish->floor ? kLowerFloorWords : 0;
}

void Smoke_HandOver(const Ppu *ppu) {
  if (!Smoke_IsShown() || ppu->mode == 7) return;
  const int row = palette_swap_flag ? 0 : 7;
  const int layer = row >= 4 && !ppu->blendSomeSprites ? 4 : 6;
  MixColors(ppu, row);
  for (int i = 0; i < kSmoke_Max; i++) {
    if (s_clouds[i].number == kSmoke_None) continue;
    const SmokeWish *wish = &s_clouds[i].wish;
    const int x = (int16)(wish->x - BG2HOFS_copy2) - kSmoke_FeetX, y = (int16)(wish->y - BG2VOFS_copy2) - kSmoke_FeetY;
    const PpuZbufType z = (PpuZbufType)(((FloorPriority(wish->floor) * 4 + 2) << 12) | (layer << 8) | (0x80 + row * kRowColors));
    OtherLine_Picture(PlaceInOrder(wish), &(OtherPicture){.x = (int16)x, .y = (int16)y, .side = kSmoke_Side, .z = z, .pixels = PictureOf(ppu, i), .colors = s_colors});
  }
  OtherLine_KeepInFront(sort_sprites_offset_into_oam_buffer / 2, kLinkEntries * kEntryWords);
}
