/* @layer bridge-wasm @kind data */
import { entitySource } from '../../entity-lights';
import type { LightSource } from './moving-lights.type';

const LIGHT_SOURCES: readonly LightSource[] = [entitySource];

export { LIGHT_SOURCES };
