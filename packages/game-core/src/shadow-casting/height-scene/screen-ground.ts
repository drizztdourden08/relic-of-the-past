/* @layer bridge-wasm @kind logic */
import type { ScreenShadowData, ShadowCastingProject } from '../../shadow-casting-types';

const screenGround = ({ ground }: ShadowCastingProject, screen: ScreenShadowData): ReadonlySet<number> => new Set([...ground, ...(screen.ground ?? [])]);

export { screenGround };
