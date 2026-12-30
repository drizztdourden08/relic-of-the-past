/* @layer bridge-wasm @kind logic */
import type { AtlasGraph } from '../atlas';

const turnsLink = ({ passages }: AtlasGraph, passage: number): boolean => passage > 0 && passages[passage]?.way?.asLink === true;

export { turnsLink };
