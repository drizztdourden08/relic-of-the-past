/* @layer core-game-hooks @kind native */
#include "gba_ending_internal.h"

#include "src/sprite_main.h"

/**
 * How the cast behaves in the cartridge's ending where it differs from play.
 *
 * Several sprite routines of the cartridge ask for main module 0x1A and act for the scene: they
 * jump on the spot, throw to each other, or leave the player alone. Three have a routine of their
 * own there (gba_ending_actors_own.c). For the others the engine's routine runs with the few
 * fields set that lead it to the cartridge's result. Nothing the cast takes, gives or hits counts
 * for the player: what the player owns is put back after each of them.
 */

enum {
  kType_Octorok = 0x08,
  kType_Hinox = 0x11,
  kType_Moblin = 0x12,
  kType_Ropa = 0x22,
  kType_Pikit = 0xaa,
  kType_Kiki = 0xb6,
  kType_Bully = 0xb9,
  kType_Thief = 0xc4,
  kType_Swamola = 0xcf,
  kType_Lynel = 0xd0,
  kType_Ganon = 0xd6,
  kRopaHop = 0x1b,
  kOctorokWalk = 0x3f,
  kOctorokTurnWalk = 0x4f,
  kPikitAimedJump = 3,
  kSwamolaShift = 0xc0,
  kLoot = 50,
  kDistressAbove = 0x10,
};

typedef struct Belongings {
  uint16 rupees_goal, rupees;
  uint8 bombs, arrows, shield, health, damage, hearts, knocked, helpless;
} Belongings;

static Belongings Keep(void) {
  return (Belongings){
    link_rupees_goal,
    link_rupees_actual,
    link_item_bombs,
    link_num_arrows,
    link_shield_type,
    link_health_current,
    link_give_damage,
    link_hearts_filler,
    link_auxiliary_state,
    link_incapacitated_timer,
  };
}

// A hit knocks the player back, and until the player's own code ends that nobody else can hit. That
// code does not run in a scene, so each of the cast meets a player who stands free.
static void StandFree(void) {
  link_auxiliary_state = link_incapacitated_timer = 0;
}

static void GiveBack(const Belongings *kept) {
  link_rupees_goal = kept->rupees_goal, link_rupees_actual = kept->rupees;
  link_item_bombs = kept->bombs, link_num_arrows = kept->arrows;
  link_shield_type = kept->shield, link_health_current = kept->health;
  link_give_damage = kept->damage, link_hearts_filler = kept->hearts;
  link_auxiliary_state = kept->knocked, link_incapacitated_timer = kept->helpless;
}

// There is always something to steal in the scene, whatever the player owns.
static void ShowLoot(void) {
  link_rupees_goal = link_item_bombs = link_num_arrows = kLoot;
}

// It hops where it stands (0x080F5FD0).
static void AfterRopa(int k, uint8 before) {
  if (before != 0 || sprite_ai_state[k] != 1)
    return;
  sprite_x_vel[k] = sprite_y_vel[k] = 0;
  sprite_z_vel[k] = kRopaHop;
}

// It walks to and fro on its row instead of turning at random (0x080E6B98).
static void AfterOctorok(int k, uint8 before, uint8 facing) {
  if (!(before & 1) || sprite_ai_state[k] & 1)
    return;
  sprite_delay_main[k] = kOctorokTurnWalk;
  sprite_D[k] = facing ^ 1;
}

// It rises on its own side of the screen, so that it stays in the picture (0x080F96C4).
static void AfterSwamola(int k, uint8 before, uint8 screen) {
  if (before != 0 || sprite_ai_state[k] != 1)
    return;
  uint16 x = sprite_A[k] | sprite_B[k] << 8;
  if (!sprite_B[k] && !screen)
    x += kSwamolaShift;
  else if (sprite_B[k] && screen)
    x -= kSwamolaShift;
  swamola_target_x_lo[k] = x, swamola_target_x_hi[k] = x >> 8;
  swamola_target_y_lo[k] = sprite_C[k], swamola_target_y_hi[k] = sprite_head_dir[k];
}

// What it knocks loose slides to the sides only (0x080E6650).
static void RunThief(int k) {
  uint16 there = 0;
  for (int j = 15; j >= 0; j--)
    there |= (sprite_state[j] != 0) << j;
  ShowLoot();
  SpriteActive_Main(k);
  for (int j = 15; j >= 0; j--)
    if (sprite_state[j] && !(there >> j & 1))
      sprite_y_vel[j] = 0;
}

// It passes through the player without a word: its own wait after a talk is kept running.
static void RunBully(int k) {
  bool free = !sprite_delay_aux4[k];
  if (free)
    sprite_delay_aux4[k] = 1;
  SpriteActive_Main(k);
  if (free)
    sprite_delay_aux4[k] = 0;
}

static void RunMoblin(int k) {
  uint16 x = cur_sprite_x, y = cur_sprite_y;
  SpriteActive_Main(k);
  Sprite_DrawDistress_custom(x, y - kDistressAbove, frame_counter);
}

static void Run(int k) {
  uint8 state = sprite_ai_state[k], facing = sprite_D[k], screen = sprite_x_hi[k];
  switch (sprite_type[k]) {
    case kType_Hinox: GbaEndingActor_Hinox(k); return;
    case kType_Lynel: GbaEndingActor_Lynel(k); return;
    case kType_Kiki: GbaEndingActor_Kiki(k); return;
    case kType_Thief: RunThief(k); return;
    case kType_Bully: RunBully(k); return;
    case kType_Moblin: RunMoblin(k); return;
    case kType_Pikit:
      ShowLoot();
      if (state == 0)
        sprite_C[k] = kPikitAimedJump;
      break;
    case kType_Ganon:
      if (state == 0)
        sprite_delay_main[k] = 0;
      break;
  }
  SpriteActive_Main(k);
  switch (sprite_type[k]) {
    case kType_Ropa: AfterRopa(k, state); break;
    case kType_Octorok: AfterOctorok(k, state, facing); break;
    case kType_Swamola: AfterSwamola(k, state, screen); break;
  }
}

void GbaEndingActor_Run(int k) {
  Belongings kept = Keep();
  StandFree();
  Run(k);
  GiveBack(&kept);
}

/** Set what the start routine of a type does only in the ending (0x080E6B14). */
void GbaEndingActor_Prep(int k) {
  if (sprite_type[k] != kType_Octorok)
    return;
  sprite_D[k] = k & 1 | 2;
  sprite_delay_main[k] = kOctorokWalk;
}
