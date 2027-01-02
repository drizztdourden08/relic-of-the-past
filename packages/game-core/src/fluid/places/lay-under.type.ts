/* @layer bridge-wasm @kind type */
import type { Rect, TrueCore } from './places.type';
import type { ShownSource } from './shown-source.type';

type LayUnder = { core: TrueCore; source: ShownSource; picture: Rect; part: Rect; under: number; isLit: boolean };

export type { LayUnder };
