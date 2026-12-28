/* @layer renderer-app @kind constants */
import { lazy } from 'react';
import type { RouteId } from '@rotp/stream-views';
import type { RoutePage } from '../stream.type';

const ROUTE_PAGES: Partial<Record<RouteId, RoutePage>> = {
  game: lazy(async () => ({ default: (await import('./GameRoute')).GameRoute })),
  'game-no-hud': lazy(async () => ({ default: (await import('./GameRoute')).GameRoute })),
  hud: lazy(async () => ({ default: (await import('./HudRoute')).HudRoute })),
  dialog: lazy(async () => ({ default: (await import('./DialogRoute')).DialogRoute })),
  notices: lazy(async () => ({ default: (await import('./NoticesRoute')).NoticesRoute })),
  timer: lazy(async () => ({ default: (await import('./TimerRoute')).TimerRoute })),
  run: lazy(async () => ({ default: (await import('./RunRoute')).RunRoute })),
  seed: lazy(async () => ({ default: (await import('./SeedRoute')).SeedRoute })),
  checks: lazy(async () => ({ default: (await import('./ChecksRoute')).ChecksRoute })),
  inventory: lazy(async () => ({ default: (await import('./InventoryRoute')).InventoryRoute })),
  items: lazy(async () => ({ default: (await import('./ItemsRoute')).ItemsRoute })),
  controls: lazy(async () => ({ default: (await import('./ControlsRoute')).ControlsRoute })),
  music: lazy(async () => ({ default: (await import('./MusicRoute')).MusicRoute })),
};

export { ROUTE_PAGES };
