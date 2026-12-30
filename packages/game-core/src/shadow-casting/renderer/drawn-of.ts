/* @layer bridge-wasm @kind logic */
import type { LightFrame } from './renderer.type';

const drawnOf = ({ drawnBox, view }: LightFrame): readonly [left: number, top: number, right: number, bottom: number] => drawnBox ?? [0, 0, view.width, view.height];

export { drawnOf };
