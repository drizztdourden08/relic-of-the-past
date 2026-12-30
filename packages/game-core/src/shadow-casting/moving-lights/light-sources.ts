/* @layer bridge-wasm @kind data */
import { createEntitySource } from '../../entity-lights';
import { createLinkLight } from './link-light';
import type { LightSource } from './moving-lights.type';

const LIGHT_SOURCES: readonly (() => LightSource)[] = [createLinkLight, createEntitySource];

export { LIGHT_SOURCES };
