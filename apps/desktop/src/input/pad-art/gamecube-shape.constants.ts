/* @layer renderer-lib @kind constants */
import type { PadShape } from './pad-art.type';

const GAMECUBE_HALF = [
  'C 236 17 262 21 282 30', 'C 295 24 312 27 320 41', 'C 340 50 352 72 354 101',
  'C 357 131 359 172 357 208', 'C 356 232 349 249 337 249', 'C 322 249 315 234 312 212',
  'C 309 194 305 182 299 172', 'C 292 192 275 205 255 205', 'C 229 205 211 187 211 163',
  'C 211 148 219 141 227 134', 'C 233 129 232 122 224 120', 'C 214 118 207 118 200 118',
];

const GAMECUBE_BACK = [
  'C 193 118 186 118 176 120', 'C 168 122 167 129 173 134', 'C 181 141 189 148 189 163',
  'C 189 187 171 205 145 205', 'C 125 205 108 192 101 172', 'C 95 182 91 194 88 212',
  'C 85 234 78 249 63 249', 'C 51 249 44 232 43 208', 'C 41 172 43 131 46 101',
  'C 48 72 60 50 80 41', 'C 88 27 105 24 118 30', 'C 138 21 164 17 200 17',
];

const GAMECUBE_SHAPE: PadShape = {
  outline: ['M 200 17', ...GAMECUBE_HALF, ...GAMECUBE_BACK, 'Z'].join(' '),
  anchors: {
    'stick.left': { x: 99, y: 88, r: 28 },
    'stick.right': { x: 253, y: 163, r: 24 },
    dpad: { x: 147, y: 163, r: 23 },
    face: { x: 295, y: 88, r: 40 },
    'shoulder.left': { x: 74, y: 20 },
    'shoulder.right': { x: 326, y: 20 },
    'trigger.left': { x: 108, y: 13 },
    'trigger.right': { x: 292, y: 13 },
    'meta.menu': { x: 200, y: 88, r: 16 },
    'meta.guide': { x: 200, y: 56, r: 9 },
    'meta.capture': { x: 170, y: 72, r: 8 },
  },
  box: { x: 34, y: -16, w: 332, h: 272 },
  tweaks: {
    'face.south': { nudge: { dx: 0, dy: -25.6 }, scale: 1.4 },
    'face.west': { nudge: { dx: -9, dy: 28 }, scale: 0.95 },
    'face.east': { nudge: { dx: 8, dy: -2 }, scale: 1.25 },
    'face.north': { nudge: { dx: -4, dy: -7 }, scale: 1.25 },
  },
};

export { GAMECUBE_SHAPE };
