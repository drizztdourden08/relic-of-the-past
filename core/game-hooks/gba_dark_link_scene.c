/* @layer core-game-hooks @kind native */
#include "gba_dark_link_internal.h"

#include "src/ancilla.h"
#include "src/dungeon.h"
#include "src/misc.h"

/**
 * The four swords after the last of the four is beaten: the cartridge's routine at 0x08124D04,
 * run by the one at 0x08124E1C.
 *
 * The swords turn around the middle of the room, one step of 64 every second frame, while the
 * ring closes from 0x80 pixels to 0x28. After 0x50 steps the player may walk. Once the player
 * stands in the middle and the ring is at its start, the swords wait 0x20 frames and fly to the
 * player for 0x60 frames. The room flashes white (0x081251D0), the player holds the sword up,
 * and 0x225 frames later the screen goes dark and the cartridge leaves for its own ending
 * (gba_ending.c). The room is marked as beaten (its room word, bit 0x8000) either way. Where the
 * ending does not play, GbaAlttp_Ending_PlaysAfterWin says so, the player is free again instead:
 * the door he came through opens and the dungeon's music comes back.
 */
enum {
  kBossBeaten = 0x8000,
  kSwords = 4,
  kWinWait = 0x40,
  kRingX = 0x1575,
  kRingY = 0x1170,
  kRingStart = 0x80,
  kRingEnd = 0x28,
  kRingSteps = 0x40,
  kRingQuarter = 0x10,
  kRingDelay = 0x50,
  kMiddleX = 0x1571,
  kMiddleY = 0x1171,
  kMiddleSpan = 0x0f,
  kHoldFrames = 0x20,
  kGatherFrames = 0x60,
  kGatherSpeed = 6,
  kSpeedUnit = 16,
  kFlashHalf = 0x0f,
  kFlashEnd = 0x1e,
  kSceneEnd = 0x225,
  kSound_Gather = 0x4f,
  kSound_Flash = 0x0f,
  kEndingMusicAt = 0x32,
  kMusic_Ending = 33,
};

enum { kWin_Wait,
       kWin_Ring,
       kWin_Hold,
       kWin_Gather,
       kWin_Flash };

#define dl_scene(k) sprite_graphics[k]

void GbaDarkLink_StartWinScene(int k) {
  dl_state(k) = kDl_WinScene;
  dl_scene(k) = kWin_Wait;
  dl_a(k) = 0;
  dl_timer(k) = kWinWait;
  dl_hidden(k) = 1;
  dl_untouchable(k) = 1;
  GbaDarkLink_Halt(k);
}

static DlPoint RingPoint(int k, int sword) {
  AncillaRadialProjection ring =
    Ancilla_GetRadialProjection((dl_a(k) + sword * kRingQuarter) & (kRingSteps - 1), dl_b(k));
  DlPoint at = {GbaDarkLink_RoomX(k, kRingX) + (ring.r6 ? -ring.r4 : ring.r4),
                GbaDarkLink_RoomY(k, kRingY) + (ring.r2 ? -ring.r0 : ring.r0)};
  return at;
}

static DlPoint WinSword(int k, int sword) {
  DlPoint at = RingPoint(k, sword);
  if (dl_scene(k) != kWin_Gather)
    return at;
  return GbaDarkLink_FlyPoint(at, GbaDarkLink_PlayerPoint(), (kGatherFrames - dl_timer(k)) * kGatherSpeed / kSpeedUnit);
}

static bool PlayerInMiddle(int k) {
  return (uint16)(link_x_coord - GbaDarkLink_RoomX(k, kMiddleX)) < kMiddleSpan && (uint16)(link_y_coord - GbaDarkLink_RoomY(k, kMiddleY)) < kMiddleSpan;
}

static void TurnRing(int k) {
  if (!(frame_counter & 1)) {
    dl_a(k) = (dl_a(k) + 1) & (kRingSteps - 1);
    if (dl_b(k) > kRingEnd)
      dl_b(k)--;
    if (dl_c(k) != 0)
      dl_c(k)--;
  }
  if (dl_c(k) != 0)
    return;
  flag_is_link_immobilized = PlayerInMiddle(k);
  if (!flag_is_link_immobilized || dl_a(k) != 0)
    return;
  dl_scene(k) = kWin_Hold;
  dl_timer(k) = kHoldFrames;
}

static void EndFight(int k) {
  link_force_hold_sword_up = 0;
  flag_is_link_immobilized = 0;
  dung_savegame_state_bits |= kBossBeaten;
  GbaAlttp_LastFightWon();
  flag_block_link_menu = 0;
  GbaDarkLink_GiveRoomColoursBack();
  sprite_state[k] = 0;
}

static void Flash(int k) {
  GbaDarkLink_CountSceneFrame(k);
  int frames = GbaDarkLink_SceneFrames(k);
  if (frames == 1)
    GbaAlttp_SpriteSound(k, kSound_Flash);
  if (frames <= kFlashEnd)
    GbaDarkLink_Whiten(frames < kFlashHalf ? frames : kFlashEnd - frames);
  if (frames == kFlashHalf)
    link_force_hold_sword_up = 1;
  if (frames == kEndingMusicAt && GbaAlttp_Ending_PlaysAfterWin()) {
    /* The ending's songs are a bank of their own. The Triforce room loads it on the usual way there;
       with the dungeon's songs the ending would fall silent after half a minute. */
    LoadCreditsSongs();
    music_control = kMusic_Ending;
  }
  if (frames <= kSceneEnd)
    return;
  if (!GbaAlttp_Ending_PlaysAfterWin()) {
    EndFight(k);
    Dung_TagRoutine_TrapdoorsUp();
    music_control = GbaAlttp_DungeonMusic();
    return;
  }
  if (INIDISP_copy != 0) {
    INIDISP_copy--;
    return;
  }
  EndFight(k);
  Dungeon_FlagRoomData_Quadrants();
  GbaAlttp_Ending_Start();
}

static void StartStage(int k, uint8 stage, uint8 timer) {
  dl_scene(k) = stage;
  dl_timer(k) = timer;
  dl_a(k) = dl_b(k) = 0;
}

void GbaDarkLink_WinScene(int k) {
  if (dl_scene(k) == kWin_Ring)
    TurnRing(k);
  else if (dl_scene(k) == kWin_Flash)
    Flash(k);
  if (dl_scene(k) == kWin_Ring || dl_scene(k) == kWin_Flash || dl_timer(k) != 0)
    return;
  if (dl_scene(k) == kWin_Wait) {
    StartStage(k, kWin_Ring, 0);
    dl_b(k) = kRingStart;
    dl_c(k) = kRingDelay;
    flag_is_link_immobilized = 1;
  } else if (dl_scene(k) == kWin_Hold) {
    dl_scene(k) = kWin_Gather;
    dl_timer(k) = kGatherFrames;
    GbaAlttp_SpriteSound(k, kSound_Gather);
  } else {
    GbaDarkLink_HideSwordColours();
    StartStage(k, kWin_Flash, 0);
  }
}

void GbaDarkLink_DrawScene(int k) {
  bool before = dl_state(k) == kDl_Intro && dl_c(k) != 0;
  bool after = dl_state(k) == kDl_WinScene && dl_scene(k) != kWin_Wait && dl_scene(k) != kWin_Flash;
  if (!before && !after)
    return;
  GbaDarkLink_LoadSwordTiles();
  GbaDarkLink_ShowSwordColours();
  for (int i = 0; i < kSwords; i++) {
    DlPoint at;
    int z = 0;
    if (after)
      at = WinSword(k, i);
    else if (!GbaDarkLink_IntroSword(k, i, &at, &z))
      continue;
    GbaDarkLink_DrawSword(k, i, at, z);
    GbaDarkLink_SwordSparkle(at, z);
  }
}
