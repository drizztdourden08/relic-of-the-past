/* @layer bridge-wasm @kind constants */
import { NAME_LENGTH, NAME_OFFSET } from '../offline-player-name.constants';
import { CHECKSUM_OFFSET, MARKER_OFFSET } from '../sram-codec/sram-codec.constants';
import { fieldFamily } from './field-family';
import { fieldKey } from './field-key';
import { gameField } from './game-field';
import type { SaveField } from './save-field.type';

const MANAGED_FIELDS: readonly SaveField[] = [
  ...fieldFamily({ id: 'file.name', group: 'managed', owner: 'game', nameKey: fieldKey('save-fields:file.name'), base: NAME_OFFSET, count: NAME_LENGTH, wide: true }),
  gameField({ id: 'file.marker', group: 'managed', kind: 'u16', offset: MARKER_OFFSET, nameKey: fieldKey('save-fields:file.marker'), locked: true }),
  gameField({ id: 'file.checksum', group: 'managed', kind: 'u16', offset: CHECKSUM_OFFSET, nameKey: fieldKey('save-fields:file.checksum'), locked: true }),
];

export { MANAGED_FIELDS };
