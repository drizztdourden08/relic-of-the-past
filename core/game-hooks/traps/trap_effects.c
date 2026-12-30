/* @layer core-game-hooks @kind native */
// What each trap does. None of them can end the game by itself or hold Link in place for good: pain and
// theft leave something, the rabbit and the dizziness wear off, and the bees never count as enemies a room
// waits for.
#include "game_hooks_internal.h"
#include "src/ancilla.h"
#include "src/hud.h"
#include "src/player.h"
#include "src/sprite.h"
#include "traps/seed_traps.h"

enum { kFramesPerSecond = 60,
       kWhole = 100,
       kRabbitStep = 256,  // turning into one clears the low byte of the game's timer
       kOneHeart = 8,
       kHeartStep = 4,
       kBlinkFrames = 58,
       kBee = 0x79,
       kBeeAwake = 1,
       kBeeWait = 48,
       kSparesRoomClear = 0x40,
       kBombAncilla = 7,
       kBombSlots = 3,
       kSound_Error = 60,
       kSound_Hurt = 38,
       kPadUp = 8,
       kPadDown = 4,
       kPadLeft = 2,
       kPadRight = 1,
       kPadDirections = 15 };

static struct {
  uint8 bees;
  uint16 frames;
  uint8 take;
} g_rules;

static uint16 g_dizzy;

void TrapEffects_Set(int bees, int seconds, int take) {
  g_rules.bees = (uint8)clampi(bees, 1, 15);
  g_rules.frames = (uint16)(clampi(seconds, 1, 600) * kFramesPerSecond);
  g_rules.take = (uint8)clampi(take, 0, kWhole);
}

static bool InControl(void) {
  return (main_module_index == MODULE_DUNGEON || main_module_index == MODULE_OVERWORLD) && submodule_index == 0;
}

bool TrapEffects_CanStart(void) {
  return InControl() && link_player_handler_state == kPlayerState_Ground && !flag_is_link_immobilized
      && !link_is_in_deep_water && !link_auxiliary_state && !link_position_mode && !link_item_in_hand && link_health_current != 0;
}

static int Taken(int held) {
  return held * g_rules.take / kWhole;
}

static void LetBeesOut(void) {
  static const int8 kWayX[8] = {8, 2, -2, -8, 10, 5, -5, -10};
  static const int8 kWayY[8] = {-8, 10, -10, 8, 2, -5, 5, -2};
  for (int i = 0; i < g_rules.bees; i++) {
    SpriteSpawnInfo info;
    int k = Sprite_SpawnDynamically(0, kBee, &info);
    if (k < 0) return;
    Sprite_SetX(k, link_x_coord + 8);
    Sprite_SetY(k, link_y_coord + 16);
    sprite_floor[k] = link_is_on_lower_level;
    sprite_ai_state[k] = kBeeAwake;
    sprite_A[k] = sprite_delay_main[k] = kBeeWait;
    sprite_delay_aux4[k] = kBeeWait;
    sprite_flags4[k] |= kSparesRoomClear;
    sprite_x_vel[k] = kWayX[i & 7];
    sprite_y_vel[k] = kWayY[i & 7];
  }
}

static void LayBomb(void) {
  uint8 held = link_item_bombs;
  link_item_bombs = held + 1;
  AncillaAdd_Bomb(kBombAncilla, kBombSlots);
  link_item_bombs = held;
  Hud_RefreshIcon();
}

static void Hurt(void) {
  int left = (link_health_current - Taken(link_health_current)) & ~(kHeartStep - 1);
  link_health_current = (uint8)clampi(left, link_health_current < kOneHeart ? link_health_current : kOneHeart, link_health_current);
  countdown_for_blink = kBlinkFrames;
  Ancilla_Sfx2_Near(kSound_Hurt);
}

static void TurnIntoRabbit(void) {
  if (link_is_bunny || link_is_bunny_mirror) return;
  int steps = (g_rules.frames + kRabbitStep / 2) / kRabbitStep;
  link_timer_tempbunny = (uint16)((steps > 0 ? steps : 1) * kRabbitStep);
}

static void EmptyBag(void) {
  link_item_bombs -= (uint8)Taken(link_item_bombs);
  if (!GameHook_RetroBowActive()) link_num_arrows -= (uint8)Taken(link_num_arrows);
  Hud_RefreshIcon();
}

void TrapEffects_Start(TrapKind kind) {
  Ancilla_Sfx2_Near(kSound_Error);
  switch (kind) {
    case kTrap_Bees: LetBeesOut(); break;
    case kTrap_Bomb: LayBomb(); break;
    case kTrap_Pain: Hurt(); break;
    case kTrap_Bunny: TurnIntoRabbit(); break;
    case kTrap_Dizzy: g_dizzy = g_rules.frames; break;
    case kTrap_Thief: link_rupees_goal -= (uint16)Taken(link_rupees_goal); break;
    case kTrap_Magic: link_magic_power -= (uint8)Taken(link_magic_power); break;
    case kTrap_Bag: EmptyBag(); break;
    default: break;
  }
}

void TrapEffects_Stop(void) {
  g_dizzy = 0;
}

void TrapEffects_FrameEnd(void) {
  if (g_dizzy > 0 && InControl()) g_dizzy--;
}

uint8 GameHook_TrapPad(uint8 pad) {
  if (g_dizzy == 0 || !SeedTraps_Active() || !InControl()) return pad;
  uint8 turned = pad & ~kPadDirections;
  if (pad & kPadUp) turned |= kPadDown;
  if (pad & kPadDown) turned |= kPadUp;
  if (pad & kPadLeft) turned |= kPadRight;
  if (pad & kPadRight) turned |= kPadLeft;
  return turned;
}
