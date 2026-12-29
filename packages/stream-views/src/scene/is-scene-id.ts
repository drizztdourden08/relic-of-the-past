/* @layer shared-config @kind logic */
import { SCENE_ID_SHAPE } from './scene.constants';

const isSceneId = (value: unknown): value is string => typeof value === 'string' && SCENE_ID_SHAPE.test(value);

export { isSceneId };
