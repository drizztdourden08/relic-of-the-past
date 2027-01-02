/* @layer bridge-wasm @kind types */
import type { getModule } from '@rotp/game-core';

type ScriptedGrantSurface =
  | { surface: 'capacity'; kind: 0 | 1 }
  | { surface: 'pond'; prize: number }
  | { surface: 'wish-pond'; pond: number; rung: number }
  | { surface: 'painting' }
  | { surface: 'bat' }
  | { surface: 'riddle'; riddle: number }
  | { surface: 'minigame'; roomId: number }
  | { surface: 'minigame-item'; game: number; item: number };

type SingleArmSurface = Exclude<ScriptedGrantSurface, { surface: 'wish-pond' | 'minigame-item' }>;

type LiveModule = NonNullable<ReturnType<typeof getModule>>;

export type { ScriptedGrantSurface, SingleArmSurface, LiveModule };
