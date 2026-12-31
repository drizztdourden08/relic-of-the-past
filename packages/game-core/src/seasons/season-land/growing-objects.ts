/* @layer bridge-wasm @kind logic */
import type { ShadowObject } from '../../shadow-casting-types';
import { classOfObject } from './class-of-object';
import { LAND_CLASS } from './season-land.constants';

const known = new WeakMap<readonly ShadowObject[], readonly ShadowObject[]>();

const growingObjects = (objects: readonly ShadowObject[]): readonly ShadowObject[] => {
  const found = known.get(objects) ?? objects.filter((object) => classOfObject(object) !== LAND_CLASS.none);
  known.set(objects, found);
  return found;
};

export { growingObjects };
