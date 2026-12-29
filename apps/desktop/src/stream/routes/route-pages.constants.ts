/* @layer renderer-app @kind constants */
import type { RouteId } from '@rotp/stream-views';
import type { RoutePage } from '../stream.type';
import { loadPage } from './load-page';

const GAME_PAGE = loadPage(async () => (await import('./GameRoute')).GameRoute);

const ROUTE_PAGES: Partial<Record<RouteId, RoutePage>> = {
  game: GAME_PAGE,
  'game-no-hud': GAME_PAGE,
  hud: loadPage(async () => (await import('./HudRoute')).HudRoute),
  dialog: loadPage(async () => (await import('./DialogRoute')).DialogRoute),
  notices: loadPage(async () => (await import('./NoticesRoute')).NoticesRoute),
  timer: loadPage(async () => (await import('./TimerRoute')).TimerRoute),
  run: loadPage(async () => (await import('./RunRoute')).RunRoute),
  seed: loadPage(async () => (await import('./SeedRoute')).SeedRoute),
  checks: loadPage(async () => (await import('./ChecksRoute')).ChecksRoute),
  inventory: loadPage(async () => (await import('./InventoryRoute')).InventoryRoute),
  items: loadPage(async () => (await import('./ItemsRoute')).ItemsRoute),
  controls: loadPage(async () => (await import('./ControlsRoute')).ControlsRoute),
  minimap: loadPage(async () => (await import('./MapRoute')).MapRoute),
  map: loadPage(async () => (await import('./MapRoute')).MapRoute),
  music: loadPage(async () => (await import('./MusicRoute')).MusicRoute),
};

export { ROUTE_PAGES };
