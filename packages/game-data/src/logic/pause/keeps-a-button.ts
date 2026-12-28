/* @layer shared-game @kind logic */
import type { SlotAssignment } from '../../controls/scheme';

const keepsAButton = (assignment: SlotAssignment): boolean => assignment.kind === 'sword' || assignment.kind === 'action';

export { keepsAButton };
