/* @layer core-game-hooks @kind native */
#pragma once

#include "snes/ppu.h"

typedef struct EnemyBurn {
  uint8_t threshold;
  int8_t x, y;
} EnemyBurn;

extern EnemyBurn g_enemy_burn_slots[128];

void EnemyBurn_Clear(void);
void EnemyBurn_DrawBody(int k, void (*draw)(int));
void EnemyBurn_Begin(Ppu *ppu);
void EnemyBurn_End(Ppu *ppu);
