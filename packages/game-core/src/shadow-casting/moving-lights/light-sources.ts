/* @layer bridge-wasm @kind data */
import { createLinkLight } from './link-light';
import type { LightSource } from './moving-lights.type';

const LIGHT_SOURCES: readonly (() => LightSource)[] = [createLinkLight];

export { LIGHT_SOURCES };
