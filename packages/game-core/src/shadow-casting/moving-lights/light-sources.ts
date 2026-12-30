/* @layer bridge-wasm @kind data */
import { createEntitySource } from '../../entity-lights';
import { createBladeLight } from '../../sword-glow';
import { createLinkLight } from './link-light';
import type { LightSource } from './moving-lights.type';

const LIGHT_SOURCES: readonly (() => LightSource)[] = [createLinkLight, createBladeLight, createEntitySource];

export { LIGHT_SOURCES };
