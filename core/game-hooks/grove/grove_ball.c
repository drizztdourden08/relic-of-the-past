/* @layer core-game-hooks @kind native */
// "Keep it going", the game of the Light World: three balls, six trees to light, a faster ball every
// round. A round won can be taken, or risked in the next one; with the last ball everything is gone.
#include "grove_internal.h"

enum {
  kStumpX = 240,
  kStumpY = 243,
  kTossFrames = 56,
  kTossReach = 26,
  kSpeed = 405,          // the plain speed of the first round, in 1/256 px a frame
  kAllTrees = 0x3f,
  kPerTree = 5,
  kPerRound = 20,
  kStoryRound = 3,
  kStoryGift = 300,
  kRestFrames = 70,
  kKnock = 28,
};

int GroveBall_Speed(void) {
  const GroveBallRules *rules = Grove_BallRules();
  int speed = kSpeed * rules->speed / 100;
  return speed + (g_grove->round - 1) * speed * rules->speed_up / 100 + GroveBall_SpeedOfRally();
}

void GroveBall_Reset(void) {
  memset(&g_grove->ball, 0, sizeof(g_grove->ball));
  memset(g_grove->ball.keeper, 128, sizeof(g_grove->ball.keeper));
}

// Lays the ball beside the stump, on a side away from Link, and picks the way it will go. Never straight
// up, where it would run between the stump and the tree above it.
void GroveBall_Toss(void) {
  static const int8 kWayX[8] = {3, 5, 7, 5, 0, -5, -7, -5}, kWayY[8] = {-7, -5, 0, 5, 7, 5, 0, -5};
  GroveBall *b = &g_grove->ball;
  int first = Grove_Random() & 7, way = first;
  int16 link_x, link_y;
  Grove_Unit(Grove_LinkX() - kStumpX, Grove_LinkY() - kStumpY, &link_x, &link_y);
  for (int i = 0; i < 8; i++) {
    way = (first + i * 3) & 7;
    if (kWayX[way] * link_x + kWayY[way] * link_y < 3 * kGrove_One) break;
  }
  Grove_Unit(kWayX[way], kWayY[way], &b->dir_x, &b->dir_y);
  b->x = kStumpX * 256 + b->dir_x * kTossReach / 4;
  b->y = kStumpY * 256 + b->dir_y * kTossReach / 4;
  b->speed = (int16)(GroveBall_Speed() * 4 / 5);
  b->rally = b->still = 0;
  b->z = 0;
  b->z_vel = 12;
  g_grove->timer = kTossFrames;
  g_grove->phase = kGrove_Ready;
  g_grove->note = 24;
  sound_effect_1 = 0x13;
}

static void StartRound(void) {
  g_grove->ball.lit = 0;
  g_grove->given = 0;
  GroveBall_Toss();
}

void GroveBall_TreeHit(int tree) {
  GroveBall *b = &g_grove->ball;
  bool fresh = (b->lit & (1 << tree)) == 0;
  b->lit |= 1 << tree;
  b->shake[tree] = 16;
  g_grove->pot += fresh ? kPerTree * g_grove->round : 1;
  sound_effect_2 = fresh ? 0x0a : 0x03;
  if (b->lit != kAllTrees) return;
  g_grove->pot += kPerRound * g_grove->round;
  g_grove->phase = kGrove_Won;
  g_grove->timer = kRestFrames;
  sound_effect_2 = 0x1b;
}

void GroveBall_Lose(void) {
  g_grove->lives--;
  g_grove->timer = kRestFrames;
  g_grove->phase = kGrove_Lost;
}

// The ball knocked Link over: he is pushed the way it was going, without losing a heart.
static void KnockLink(void) {
  const GroveBall *b = &g_grove->ball;
  link_actual_vel_x = (uint8)(b->dir_x * kKnock / kGrove_One);
  link_actual_vel_y = (uint8)(b->dir_y * kKnock / kGrove_One);
  g_ram[0xc7] = link_actual_vel_z = kKnock / 2;
  link_z_coord = 0;
  link_incapacitated_timer = 14;
  link_auxiliary_state = 1;
  sound_effect_1 = 0x26;
}

static void Play(int k) {
  GroveBall_Roll();
  if (g_grove->phase == kGrove_Play && GroveBall_HitsLink()) {
    KnockLink();
    GroveBall_Lose();
  }
}

static void AfterRound(int k) {
  if (g_grove->timer) {
    g_grove->timer--;
    return;
  }
  if (Sprite_CheckIfLinkIsBusy() || GroveItems_Give(false)) return;
  bool story = g_grove->round == kStoryRound && Grove_FirstWin(false);
  Grove_NoteBest(false, g_grove->round);
  if (story) {
    Grove_Pay(kStoryGift);
    Grove_Say(kGroveLine_BallStory);
    return;
  }
  bool choice = Grove_BallRules()->choice;
  Grove_SayNumber(choice ? kGroveLine_BallWon : kGroveLine_BallOn, g_grove->pot);
  g_grove->phase = kGrove_Taken;
}

static void AfterBall(void) {
  if (g_grove->timer) {
    g_grove->timer--;
    return;
  }
  if (g_grove->lives) {
    GroveBall_Toss();
    return;
  }
  Grove_Say(kGroveLine_BallLost);
  g_grove->phase = kGrove_Wait;
}

static void Answer(int k) {
  if (!Grove_BallRules()->choice || !Grove_Choice(0)) {
    g_grove->round++;
    StartRound();
    return;
  }
  Grove_Pay(g_grove->pot);
  Grove_Say(kGroveLine_BallTaken);
  g_grove->ball.lit = 0;
  g_grove->phase = kGrove_Wait;
}

static void Offer(void) {
  if (!Grove_Choice(0)) {
    Grove_Say(kGroveLine_NotNow);
    g_grove->phase = kGrove_Wait;
  } else if (!GameHook_MinigameTakeFee(kMinigame_GroveBall, kGrove_Price)) {
    Grove_Refuse(kMinigame_GroveBall, kGroveLine_NoRupees);
    g_grove->phase = kGrove_Wait;
  } else {
    Grove_CountTry(false);
    Grove_Seed();
    g_grove->round = 1;
    g_grove->lives = Grove_BallRules()->balls;
    g_grove->pot = 0;
    StartRound();
  }
}

static void Wait(int k) {
  int best = Grove_Best(false), own = GameHook_MinigameQuestion(kMinigame_GroveBall, -1);
  Grove_SetRecord(best);
  bool asked = own >= 0 ? (Sprite_ShowSolicitedMessage(k, (uint16)own) & 0x100) != 0
                        : Grove_AskedNumber(k, best ? kGroveLine_BallAgain : kGroveLine_BallOffer, kGrove_Price);
  if (asked) g_grove->phase = kGrove_Offer;
}

void GroveBall_Run(int k) {
  GroveBall_Keepers();
  if (g_grove->note) g_grove->note--;
  switch (g_grove->phase) {
    case kGrove_Wait: Wait(k); break;
    case kGrove_Offer: Offer(); break;
    case kGrove_Ready:
      if (--g_grove->timer == 0) g_grove->phase = kGrove_Play;
      break;
    case kGrove_Play: Play(k); break;
    case kGrove_Won: AfterRound(k); break;
    case kGrove_Taken: Answer(k); break;
    case kGrove_Lost: AfterBall(); break;
    default: break;
  }
}
