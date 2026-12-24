/* @layer renderer-components @kind constants */
import type { EntryViewMode } from '../../behavior/language-behavior.type';
import type { FitChip, TriggerFacts } from './entry.type';

const EXCERPT_LIMIT = 96;
const EXCERPT_LEAD = 24;

const WAIT_BUTTON_CODE = 'Waitkey';
const PAUSE_CODE = 'Wait';

const NEAR_LIMIT_RATIO = 0.9;

const NOT_MEASURED: FitChip = { label: '', variant: 'success', detail: '' };

const NO_FACTS: TriggerFacts = {
  by: null, who: '', where: '', native: null, alsoNames: [], citation: '',
};

const VIEW_MODES: readonly EntryViewMode[] = ['read', 'edit', 'preview'];

export {
  EXCERPT_LEAD, EXCERPT_LIMIT, NEAR_LIMIT_RATIO, NO_FACTS, NOT_MEASURED, PAUSE_CODE, VIEW_MODES, WAIT_BUTTON_CODE,
};
