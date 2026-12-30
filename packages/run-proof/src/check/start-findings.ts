/* @layer shared-run @kind logic */
import { firstOtherSlot } from '../setup/first-other-slot';
import type { PlayedPart } from './part-findings.type';
import type { ProofFinding } from './proof-result.type';
import { saveOf } from './save-of';

const startFindings = ({ part, index, savesBefore, setup }: PlayedPart): ProofFinding[] => {
  const at = { part: index, from: 0, to: 0 };
  const save = saveOf(part);
  const isOtherSave = save !== null && !savesBefore.has(save);
  const other = setup === null ? null : firstOtherSlot(part, setup);
  return [
    ...(isOtherSave ? [{ ...at, kind: index === 0 ? 'start' : 'save', detail: 'save' } as const] : []),
    ...(setup === null ? [{ ...at, kind: 'no-setup', detail: 'setup' } as const] : []),
    ...(other === null ? [] : [{ ...at, kind: 'setup', detail: other } as const]),
  ];
};

export { startFindings };
