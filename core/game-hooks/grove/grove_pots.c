/* @layer core-game-hooks @kind native */
// "Where is he?", the game of the Dark World: the bully's round friend hides under a pot, the pots are
// mixed, and Link lifts one. Every win doubles the stake, and the wrong pot loses it.
#include "grove_internal.h"

enum {
  kDropFrames = 112,     // the friend jumps to his place and the pots come down
  kRevealFrames = 70,
  kRevealLost = 120,
  kGiftRounds = 4,
  kGift = 300,
  kReach = 30,           // how far Link reaches for a pot, in pixels
  kBodyX = 14,           // a pot's box against Link's
  kBodyY = 12,
  kPotMiddle = 6,        // from the line a pot stands on up to the middle of its foot
};

static const uint8 kStake[3] = {20, 50, 100};

void GrovePots_Reset(void) {
  memset(&g_grove->pots, 0, sizeof(g_grove->pots));
  g_grove->pots.a = g_grove->pots.b = g_grove->pots.c = g_grove->pots.d = 0xff;
}

static void Deal(void) {
  GrovePots_Reset();
  GrovePots *p = &g_grove->pots;
  const GrovePotRules *rules = Grove_PotRules();
  int count = rules->fewest + (g_grove->round - 1) / 2;
  p->count = (uint8)(count > rules->most ? rules->most : count);
  for (int i = 0; i < p->count; i++) p->place[i] = (uint8)i;
  p->who = (uint8)(Grove_Random() * p->count >> 8);
  p->chosen = 0xff;
  g_grove->given = 0;
  g_grove->timer = kDropFrames;
  g_grove->phase = kGrove_Ready;
}

// Which pot Link stands at and looks at, or -1.
int GrovePots_Facing(void) {
  static const int8 kLookX[4] = {0, 0, -1, 1}, kLookY[4] = {-1, 1, 0, 0};
  int look = (link_direction_facing >> 1) & 3, best = -1, nearest = kReach * kReach;
  for (int i = 0; i < g_grove->pots.count; i++) {
    GrovePoint s = GrovePots_Spot(i);
    int dx = s.x - Grove_LinkX(), dy = s.y - kPotMiddle - Grove_LinkY();
    int ahead = dx * kLookX[look] + dy * kLookY[look], aside = dx * kLookY[look] + dy * kLookX[look];
    if (ahead <= 0 || aside > 11 || aside < -11 || dx * dx + dy * dy >= nearest) continue;
    nearest = dx * dx + dy * dy;
    best = i;
  }
  return best;
}

// Link cannot walk through a pot. A pot that comes to him pushes him aside.
void GrovePots_Block(void) {
  for (int i = 0; i < g_grove->pots.count; i++) {
    if (i == g_grove->pots.chosen) continue;
    GrovePoint s = GrovePots_Spot(i);
    int dx = Grove_LinkX() - s.x, dy = Grove_LinkY() + 2 - (s.y - kPotMiddle);
    int in_x = kBodyX - (dx < 0 ? -dx : dx), in_y = kBodyY - (dy < 0 ? -dy : dy);
    if (in_x <= 0 || in_y <= 0) continue;
    Sprite_NullifyHookshotDrag();
    Link_CancelDash();
    if (in_x < in_y) link_x_coord += dx < 0 ? -in_x : in_x;
    else link_y_coord += dy < 0 ? -in_y : in_y;
  }
}

static void Pick(void) {
  int pot = GrovePots_Facing();
  if (pot < 0 || !(filtered_joypad_L & 0x80)) return;
  filtered_joypad_L &= 0x7f;
  g_grove->pots.chosen = (uint8)pot;
  g_grove->phase = kGrove_Reveal;
  g_grove->timer = pot == g_grove->pots.who ? kRevealFrames : kRevealLost;
  sound_effect_1 = 0x1d;
}

static void Reveal(void) {
  const GrovePots *p = &g_grove->pots;
  bool found = p->chosen == p->who;
  flag_is_link_immobilized = 1;
  if (!link_is_bunny_mirror) link_state_bits = 0x80;
  if (g_grove->timer == kRevealFrames - 20) sound_effect_2 = found ? 0x1b : 0x3c;
  if (--g_grove->timer) return;
  flag_is_link_immobilized = 0;
  link_state_bits = 0;
  if (!found) {
    Grove_Say(kGroveLine_PotsLost);
    g_grove->phase = kGrove_Wait;
    return;
  }
  int pays = g_grove->pot * Grove_PotRules()->pays, most = Grove_MostWon(g_grove->stake);
  g_grove->pot = (uint16)(pays > most ? most : pays);
  Grove_NoteBest(true, g_grove->round);
  g_grove->phase = kGrove_Won;
}

static void Won(void) {
  if (Sprite_CheckIfLinkIsBusy() || GroveItems_Give(true)) return;
  if (g_grove->round == kGiftRounds && Grove_FirstWin(true)) {
    Grove_Pay(kGift);
    Grove_Say(kGroveLine_PotsGift);
    return;
  }
  Grove_SayNumber(kGroveLine_PotsWon, g_grove->pot);
  g_grove->phase = kGrove_Taken;
}

static void Answer(void) {
  if (!Grove_Choice(0)) {
    g_grove->round++;
    Deal();
    return;
  }
  Grove_Pay(g_grove->pot);
  Grove_Say(kGroveLine_PotsTaken);
  g_grove->phase = kGrove_Wait;
}

// The question that names the price a seed set, or -1.
static int SeedQuestion(void) { return GameHook_MinigameQuestion(kMinigame_GrovePots, -1); }

static void Offer(void) {
  g_grove->phase = kGrove_Wait;
  if (!Grove_Choice(0)) {
    Grove_Say(kGroveLine_PotsNotNow);
  } else {
    int own = SeedQuestion();
    if (own >= 0) Sprite_ShowMessageUnconditional((uint16)own);
    else Grove_Say(kGroveLine_PotsStake);
    g_grove->phase = kGrove_Stake;
  }
}

// Takes the stake the player picked, or the price of the seed. What the friend is worth is the stake, or
// the Rupees of that price. 0 when nothing was paid, after the bully said why.
static int TakeStake(void) {
  if (SeedQuestion() >= 0) {
    int worth = GameHook_MinigameRupees(kMinigame_GrovePots, kGrove_Price);
    if (Grove_Choice(0) && GameHook_MinigameTakeFee(kMinigame_GrovePots, 0)) return worth;
    if (Grove_Choice(0)) Grove_Refuse(kMinigame_GrovePots, kGroveLine_PotsNoRupees);
    else Grove_Say(kGroveLine_PotsNotNow);
    return 0;
  }
  int stake = kStake[choice_in_multiselect_box < 3 ? choice_in_multiselect_box : 0];
  if (link_rupees_goal < stake) {
    Grove_Say(kGroveLine_PotsNoRupees);
    return 0;
  }
  link_rupees_goal -= stake;
  return stake;
}

static void Stake(void) {
  int stake = TakeStake();
  g_grove->phase = kGrove_Wait;
  if (stake == 0) return;
  Grove_CountTry(true);
  Grove_Seed();
  g_grove->stake = g_grove->pot = (uint16)stake;
  g_grove->round = 1;
  Deal();
}

static void Wait(int k) {
  int best = Grove_Best(true);
  Grove_SetRecord(best);
  if (Grove_Asked(k, best ? kGroveLine_PotsAgain : kGroveLine_PotsOffer)) g_grove->phase = kGrove_Offer;
}

void GrovePots_Run(int k) {
  switch (g_grove->phase) {
    case kGrove_Wait: Wait(k); break;
    case kGrove_Offer: Offer(); break;
    case kGrove_Stake: Stake(); break;
    case kGrove_Ready:
      if (--g_grove->timer == 0) {
        GrovePots_StartMix();
        g_grove->phase = kGrove_Play;
      }
      break;
    case kGrove_Play:
      if (GrovePots_Mix()) g_grove->phase = kGrove_Pick;
      break;
    case kGrove_Pick: Pick(); break;
    case kGrove_Reveal: Reveal(); break;
    case kGrove_Won: Won(); break;
    case kGrove_Taken: Answer(); break;
    default: break;
  }
  if (g_grove->phase >= kGrove_Ready && g_grove->phase <= kGrove_Pick) GrovePots_Block();
}
