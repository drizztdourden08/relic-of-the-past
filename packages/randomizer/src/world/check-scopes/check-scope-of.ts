/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { checkNameText } from '../display-names/check-name-text';
import { WAY_LABEL } from '../setting-blocks/setting-words.constants';
import { EVERY_PERCENT, OWN_LIST, SHARE_STEP } from './check-scopes.constants';
import { readsOwnList } from './reads-own-list';
import { scopePresetsOf } from './scope-presets-of';
import { scopePreviewOf } from './scope-preview-of';
import { SCOPE_WAYS } from './scope-words.constants';
import type { CheckScope, CheckScopeParts } from './check-scopes.type';

const checkScopeOf = ({ key, lead, label, help, leadLabel, group, groups }: CheckScopeParts): CheckScope => {
  const checks = groups.flatMap((one) => one.checks);
  return {
    groups,
    block: {
      key,
      label,
      help,
      group,
      lead,
      places: groups.map((one) => ({ id: one.id, get label() { return one.label; } })),
      fields: {
        way: { kind: 'pick', label: WAY_LABEL, of: SCOPE_WAYS, start: 'all' },
        share: {
          kind: 'range', label: msg('randomizer-world:block.scope.share'), min: 0, max: EVERY_PERCENT, step: SHARE_STEP, start: [50, 50],
          valueText: (value) => `${value} %`, shown: ({ way }) => way === 'by-seed',
        },
      },
      common: {
        [lead]: { kind: 'switch', label: leadLabel, start: true },
        [OWN_LIST]: {
          kind: 'ticks',
          label: msg('randomizer-world:block.scope.own'),
          of: checks.map((check) => ({ value: check, get label() { return checkNameText(check); } })),
          start: checks,
        },
      },
      commonIdle: (setting) => !readsOwnList(setting, groups),
      presets: scopePresetsOf(lead),
      preview: scopePreviewOf(lead, groups),
    },
  };
};

export { checkScopeOf };
