/* @layer bridge-wasm @kind types */
import type { SeedTwists } from '@rotp/randomizer';

type EnemyTwists = Pick<SeedTwists, 'bossArenas' | 'drops' | 'enemies' | 'enemyNumbers' | 'thieves'>;

export type { EnemyTwists };
