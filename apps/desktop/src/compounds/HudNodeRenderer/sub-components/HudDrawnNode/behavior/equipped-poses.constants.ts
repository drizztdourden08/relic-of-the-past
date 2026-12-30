/* @layer renderer-hud @kind constants */
import type { HeroPoseKind } from '@rotp/game-core';
import type { HudHeroPose } from '@rotp/hud';

const EQUIPPED_POSES: Readonly<Partial<Record<HudHeroPose, HeroPoseKind>>> = { guard: 'guard', charge: 'charge', bow: 'bow' };

const PLAIN_POSES: Readonly<Partial<Record<HudHeroPose, HudHeroPose>>> = { guard: 'stand', charge: 'swing', bow: 'use' };

export { EQUIPPED_POSES, PLAIN_POSES };
