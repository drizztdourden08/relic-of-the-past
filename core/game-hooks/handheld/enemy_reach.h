/* @layer core-game-hooks @kind native */
// Items that reach enemies beyond the original game.
#ifndef HANDHELD_ENEMY_REACH_H
#define HANDHELD_ENEMY_REACH_H

/** One frame of the flame of the Lamp in slot |k|. Call site: Ancilla2F_LampFlame (ancilla.c). */
void GameHook_LampFlameBurns(int k);

#endif  // HANDHELD_ENEMY_REACH_H
