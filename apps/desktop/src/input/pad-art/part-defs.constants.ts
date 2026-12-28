/* @layer renderer-lib @kind constants */
import type { PartDef } from './pad-art.type';

const PART_DEFS: readonly PartDef[] = [
  { anchor: 'trigger.left', kind: 'analog', position: 'LEFT_TRIGGER' },
  { anchor: 'trigger.right', kind: 'analog', position: 'RIGHT_TRIGGER' },
  { anchor: 'shoulder.left', kind: 'button', position: 'LEFT_SHOULDER' },
  { anchor: 'shoulder.right', kind: 'button', position: 'RIGHT_SHOULDER' },
  { anchor: 'stick.left', kind: 'stick', position: 'LEFT_X' },
  { anchor: 'stick.right', kind: 'stick', position: 'RIGHT_X' },
  { anchor: 'dpad.up', kind: 'dpad', position: 'DPAD_UP' },
  { anchor: 'face.north', kind: 'button', position: 'NORTH' },
  { anchor: 'face.west', kind: 'button', position: 'WEST' },
  { anchor: 'face.east', kind: 'button', position: 'EAST' },
  { anchor: 'face.south', kind: 'button', position: 'SOUTH' },
  { anchor: 'meta.view', kind: 'button', position: 'BACK' },
  { anchor: 'meta.menu', kind: 'button', position: 'START' },
  { anchor: 'meta.guide', kind: 'button', position: 'GUIDE' },
  { anchor: 'meta.capture', kind: 'button', position: 'MISC1' },
];

const PATH_KINDS: ReadonlySet<string> = new Set(['stick', 'dpad']);

export { PART_DEFS, PATH_KINDS };
