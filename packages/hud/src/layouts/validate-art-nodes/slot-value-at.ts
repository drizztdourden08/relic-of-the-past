/* @layer shared-hud @kind logic */
import { ISSUE } from '../issue-texts';
import { validateValue } from '../validate-value';
import type { Value } from '../../types/hud-value';
import type { NodeContext } from '../node-context.type';

const slotValueAt = (raw: unknown, path: string, { issues, context }: NodeContext): Value | null => {
  const slot = validateValue(raw, path, issues, context);
  const isBadNumber = typeof slot === 'number' && (!Number.isInteger(slot) || slot < 1);
  if (raw === undefined || isBadNumber) issues.push({ path, message: ISSUE.slotNumber() });
  return slot === undefined || isBadNumber ? null : slot;
};

export { slotValueAt };
