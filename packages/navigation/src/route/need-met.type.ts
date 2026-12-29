/* @layer bridge-wasm @kind types */
import type { Possessions } from './route.type';

type NeedReader = (value: string, has: Possessions) => boolean;

export type { NeedReader };
