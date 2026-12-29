/* @layer shared-config @kind logic */
import { isNetworkKey } from '../guard/is-network-key';
import type { RouteId } from '../route/route.type';
import { STREAM_ROUTES } from '../route/routes.constants';
import { normalizeScene } from '../scene/normalize-scene';
import { SCENE_LIMITS } from '../scene/scene.constants';
import type { SceneDef } from '../scene/scene.type';
import { isRecord } from './is-record';
import { normalizeOptions } from './normalize-options';
import type { RouteSettings, StreamViewsSettings } from './settings.type';

const routesOf = (raw: unknown): Record<RouteId, RouteSettings> => {
  const source = isRecord(raw) ? raw : {};
  const entries = STREAM_ROUTES.map((route) => {
    const saved = source[route.id];
    const record = isRecord(saved) ? saved : {};
    return [route.id, { on: record.on !== false, options: normalizeOptions(route, record.options) }] as const;
  });
  return Object.fromEntries(entries) as Record<RouteId, RouteSettings>;
};

const scenesOf = (raw: unknown): SceneDef[] => {
  const byId = new Map<string, SceneDef>();
  for (const entry of Array.isArray(raw) ? raw : []) {
    const scene = normalizeScene(entry);
    if (scene && !byId.has(scene.id)) byId.set(scene.id, scene);
  }
  return [...byId.values()].slice(0, SCENE_LIMITS.scenes);
};

const normalizeSettings = (raw: unknown): StreamViewsSettings => {
  const source = isRecord(raw) ? raw : {};
  return {
    enabled: source.enabled === true,
    access: source.access === 'local-network' ? 'local-network' : 'this-computer',
    networkKey: isNetworkKey(source.networkKey) ? source.networkKey : '',
    sound: source.sound === 'stream' ? 'stream' : 'computer',
    keepLocalSound: source.keepLocalSound !== false,
    timing: source.timing === 'fastest' ? 'fastest' : 'in-step',
    raisePriority: source.raisePriority !== false,
    routes: routesOf(source.routes),
    scenes: scenesOf(source.scenes),
  };
};

export { normalizeSettings };
