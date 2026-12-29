/* @layer renderer-components @kind logic */
import { createElement } from 'react';
import type { ControlsTabDef } from '@drizztdourden08/brock-input/renderer';
import { remapAssignments } from '@rotp/input-mapping';
import { openSetting } from '@app/settings-nav/open-setting';
import { assignmentLabel } from './assignment-label';
import { backgroundInputTab } from './background-input-tab';
import { cheatActionDefs } from './cheat-action-defs';
import { clashName } from './clash-name';
import { directionsTab } from './directions-tab';
import { markClashingActions } from './mark-clashing-actions';
import { slotRowLabel } from './slot-row-label';
import { shortcutActionDefs } from './shortcut-action-defs';
import { snesActionDefs } from './snes-action-defs';
import { coreVerbGroups } from './core-verbs.constants';
import { keyboardSlots } from './keyboard-slots';
import { SlotsFooter } from './SlotsFooter';
import { touchTab } from './touch-tab';
import type { BuildControlsTabsArgs } from './build-controls-tabs.type';

const openCheatsSettings = () => openSetting('cheatsEnabled');

const modernTab = (args: BuildControlsTabsArgs, disabledReason: string | null): ControlsTabDef => {
  const { assignments, functions, clashes, extraVerbs, onChange, t, text } = args;
  const nameOf = clashName(t, text);
  return {
  id: 'modern',
  label: t('profiles:controls.tabs.modern'),
  kind: 'verbs',
  disabledReason,
  groups: coreVerbGroups(t, extraVerbs),
  slots: {
    assignmentLabel: (index) => slotRowLabel({ label: assignmentLabel(assignments[index], t), index, clashes, nameOf, t }),
    onRenumber: (renumber) => onChange({ modernScheme: { assignments: remapAssignments(assignments, renumber) } }),
    keyboardSlots,
    footer: (context) => createElement(SlotsFooter, { context, assignments, functions, onChange }),
  },
  };
};

const buildControlsTabs = (args: BuildControlsTabsArgs): readonly ControlsTabDef[] => {
  const { settings, scheme, experimental, touch, mobile, clashes, onChange, cheatsOffMessage, t, text } = args;
  const { cheatsEnabled, hapticsEnabled, inputWhileUnfocused } = settings;
  return [
    {
      id: 'controls',
      label: t('profiles:controls.tabs.vanilla'),
      kind: 'actions',
      scope: 'profile',
      actions: snesActionDefs(text),
      middleLabel: t('profiles:controls.tabs.snes'),
      acceptsDeviceDrop: true,
      disabledReason: scheme === 'modern' ? t('profiles:controls.tabs.vanilla-only') : null,
    },
    ...(experimental ? [modernTab(args, scheme === 'classic' ? t('profiles:controls.tabs.modern-only') : null)] : []),
    {
      id: 'shortcuts',
      label: t('profiles:controls.tabs.shortcuts'),
      kind: 'actions',
      scope: 'global',
      title: t('profiles:controls.tabs.shortcuts-title'),
      actions: markClashingActions(shortcutActionDefs(text), clashes, t),
      reserved: [{ label: t('profiles:controls.tabs.open-menu'), bindingLabel: t('profiles:key-label.escape'), glyph: 'kb-escape' }],
    },
    {
      id: 'cheats',
      label: t('profiles:controls.tabs.cheats'),
      kind: 'actions',
      scope: 'global',
      title: t('profiles:controls.tabs.cheats-title'),
      actions: markClashingActions(cheatActionDefs(text), clashes, t),
      gate: { active: !cheatsEnabled, message: cheatsOffMessage, onOpenSettings: openCheatsSettings },
    },
    {
      id: 'options',
      label: t('profiles:controls.tabs.options'),
      kind: 'options',
      haptics: { enabled: hapticsEnabled, onChange: (enabled) => onChange({ hapticsEnabled: enabled }) },
    },
    ...(mobile ? [touchTab({ touch, onChange }, t)] : [backgroundInputTab({ inputWhileUnfocused, onChange }, t)]),
    directionsTab({ settings, onChange }, t),
  ];
};

export { buildControlsTabs };
