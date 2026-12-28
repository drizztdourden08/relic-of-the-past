/* @layer electron-main @kind logic */
import { GLYPH_SHEET_PATH, SPRITES_PATH_PREFIX, routeByPath, sceneIdOfPath } from '@rotp/stream-views';
import { PAGE_FILE, SAFE_RELATIVE_PATH, SOUND_PAGE_FILE, SPRITE_FILE, STATIC_PREFIXES } from './server.constants';
import type { ServerConfig } from './server.type';

type PageTarget = { roots: readonly string[]; relative: string; page: boolean } | { bytes: Buffer; type: string };

const pageFileFor = (path: string, { routes, scenes }: ServerConfig): string | null => {
  const route = routeByPath(path);
  if (route) {
    const file = route.sound ? SOUND_PAGE_FILE : PAGE_FILE;
    return routes[route.id].on ? file : null;
  }
  const sceneId = sceneIdOfPath(path);
  return sceneId !== null && scenes.some(({ id }) => id === sceneId) ? PAGE_FILE : null;
};

const staticTarget = (path: string, { pageRoots, spritesDir }: ServerConfig): PageTarget | null => {
  if (path.startsWith(SPRITES_PATH_PREFIX)) {
    const name = path.slice(SPRITES_PATH_PREFIX.length);
    return spritesDir !== null && SPRITE_FILE.test(name) ? { roots: [spritesDir], relative: name, page: false } : null;
  }
  const relative = path.slice(1);
  const allowed = STATIC_PREFIXES.some((prefix) => path.startsWith(prefix)) && SAFE_RELATIVE_PATH.test(relative);
  return allowed ? { roots: pageRoots, relative, page: false } : null;
};

const pageTargetOf = (path: string, config: ServerConfig, glyphs: Buffer | null): PageTarget | null => {
  const pageFile = pageFileFor(path, config);
  if (pageFile !== null) return { roots: config.pageRoots, relative: pageFile, page: true };
  if (path === GLYPH_SHEET_PATH) return glyphs ? { bytes: glyphs, type: 'image/png' } : null;
  return staticTarget(path, config);
};

export { pageTargetOf };
export type { PageTarget };
