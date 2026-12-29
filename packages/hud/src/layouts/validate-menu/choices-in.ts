/* @layer shared-hud @kind logic */
import { hudChoiceName } from '../../data/variables';
import { isRecord } from '../validate-box';

const choicesIn = (raw: unknown): string[] => (Array.isArray(raw) ? raw : []).flatMap((choice: unknown) => (
  isRecord(choice) && typeof choice.id === 'string' ? [hudChoiceName(choice.id)] : []
));

export { choicesIn };
