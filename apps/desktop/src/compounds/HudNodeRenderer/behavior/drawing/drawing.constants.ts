/* @layer renderer-hud @kind constants */
import type { DrawTransform } from './node-drawing.type';

const AT_REST: DrawTransform = { zoom: 1, x: 0, y: 0 };

const COLOUR_KEYS: ReadonlySet<string> = new Set(['color', 'stroke', 'fill', 'track', 'colors', 'outline']);

const NEW_PARTS: ReadonlySet<string> = new Set(['page', 'link', 'bar', 'hero', 'snapshot']);

export { AT_REST, COLOUR_KEYS, NEW_PARTS };
