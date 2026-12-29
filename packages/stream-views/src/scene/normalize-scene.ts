/* @layer shared-config @kind logic */
import { normalizeOptions } from '../settings/normalize-options';
import { isRecord } from '../settings/is-record';
import { routeById } from '../route/route-by-id';
import { sizeOfRoute } from '../route/size-of-route';
import { isSceneId } from './is-scene-id';
import { SCENE_LIMITS } from './scene.constants';
import type { SceneBox, SceneDef } from './scene.type';

const sideOf = (raw: unknown, fallback: number): number => {
  const side = typeof raw === 'number' && Number.isFinite(raw) ? Math.round(raw) : fallback;
  return Math.min(SCENE_LIMITS.maxSide, Math.max(SCENE_LIMITS.minSide, side));
};

const placeOf = (raw: unknown): number => (typeof raw === 'number' && Number.isFinite(raw) ? Math.round(raw) : 0);

const boxOf = (raw: unknown): SceneBox | null => {
  if (!isRecord(raw) || typeof raw.route !== 'string') return null;
  const route = routeById(raw.route);
  if (!route) return null;
  return {
    route: route.id,
    x: placeOf(raw.x),
    y: placeOf(raw.y),
    width: sideOf(raw.width, sizeOfRoute(route, null).width),
    height: sideOf(raw.height, sizeOfRoute(route, null).height),
    options: normalizeOptions(route, raw.options),
  };
};

const normalizeScene = (raw: unknown): SceneDef | null => {
  if (!isRecord(raw) || !isSceneId(raw.id)) return null;
  const boxes = Array.isArray(raw.boxes) ? raw.boxes.slice(0, SCENE_LIMITS.boxes) : [];
  return {
    id: raw.id,
    label: typeof raw.label === 'string' ? raw.label.slice(0, SCENE_LIMITS.label) : '',
    width: sideOf(raw.width, SCENE_LIMITS.maxSide),
    height: sideOf(raw.height, SCENE_LIMITS.maxSide),
    boxes: boxes.map(boxOf).filter((box): box is SceneBox => box !== null),
  };
};

export { normalizeScene };
