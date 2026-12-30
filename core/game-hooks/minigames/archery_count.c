/* @layer core-game-hooks @kind native */
// The arrows Link owns while he is with the archery host, in a randomizer session.
//
// The host remembers the arrow count as his room loads and writes it back on every frame, so that a shot of
// the game costs none of Link's own arrows (sprite_main.c Sprite_65_ArcheryGame). That also undid a price in
// arrows, and arrows that arrived in his room. By the end of a frame he has taken the shot back, so what the
// count says then is what Link owns, and the host remembers that.
//
// Outside a session nothing is written: the count is the host's own on every frame.
#include "game_hooks_internal.h"
#include "archery_count.h"
#include "seed_tables.h"

enum { kSprites = 16,
       kSprite_Archery = 0x65,
       kState_Active = 9 };

void ArcheryCount_FrameEnd(void) {
  bool session = (enhanced_features4 & kSeedTables_Gate) != 0 || GrantSeamOpen();
  if (!session || !player_is_indoors) return;
  for (int k = 0; k < kSprites; k++) {
    bool host = sprite_state[k] == kState_Active && sprite_type[k] == kSprite_Archery && sprite_A[k] == 0;
    if (host) sprite_subtype[k] = link_num_arrows;
  }
}
