/* @layer core-game-hooks @kind native */
// Statues any way (statue_hold.c). A statue Link holds with A moves with him in all eight directions
// while kFeatures4_StatuesAnyWay is set. Clear, each call returns what the game had: the argument,
// or false.
#pragma once

#include "src/types.h"

// player.c: the directions that move Link while he holds a statue.
uint8 GameHook_StatueWays(uint8 away);
// sprite_main.c: true when the hold moved the statue this frame.
bool GameHook_StatueFollows(int k);
// player_oam.c: the pull pose while Link holds something.
bool GameHook_PullPose(bool holds);
