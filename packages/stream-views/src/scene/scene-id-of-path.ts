/* @layer shared-config @kind logic */
import { SCENE_PATH_PREFIX } from '../route/routes.constants';
import { isSceneId } from './is-scene-id';

const sceneIdOfPath = (path: string): string | null => {
  const id = path.startsWith(SCENE_PATH_PREFIX) ? path.slice(SCENE_PATH_PREFIX.length) : null;
  return isSceneId(id) ? id : null;
};

export { sceneIdOfPath };
