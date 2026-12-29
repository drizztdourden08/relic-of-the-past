/* @layer renderer-components @kind logic */
import type { ProfileWizardApi } from '../ProfileCreateWizard.type';

const leavingStopsCreating = (wizard: ProfileWizardApi): ProfileWizardApi => (wizard.busy ? { ...wizard, dirty: false } : wizard);

export { leavingStopsCreating };
