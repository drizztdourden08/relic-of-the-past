/* @layer bridge-wasm @kind logic */
import type { DevCore } from '../dev-tools/dev-tools.type';
import { readWalkField } from '../dev-tools/walk-field/read-walk-field';
import type { WalkField } from '../dev-tools/walk-field/walk-field.type';
import { PATH_FIELD_EXPORTS } from './path-view.constants';

const readPathField = (core: DevCore, isWide: boolean): WalkField | null => readWalkField(core, isWide, PATH_FIELD_EXPORTS);

export { readPathField };
