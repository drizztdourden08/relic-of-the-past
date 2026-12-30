/* @layer bridge-wasm @kind logic */
import type { AtlasGraph } from '../atlas';

const layoutsOf = ({ passages }: AtlasGraph, passage: number): readonly string[] | undefined =>
  (passage > 0 ? passages[passage]?.way?.layouts : undefined);

export { layoutsOf };
