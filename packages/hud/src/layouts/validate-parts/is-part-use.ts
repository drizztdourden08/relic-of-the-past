/* @layer shared-hud @kind logic */
import { isRecord } from '../validate-box';
import type { PartUseRecord } from './validate-parts.type';

const isPartUse = (value: unknown): value is PartUseRecord => (
  isRecord(value) && value.kind === 'element' && isRecord(value.element) && value.element.type === 'part'
);

export { isPartUse };
