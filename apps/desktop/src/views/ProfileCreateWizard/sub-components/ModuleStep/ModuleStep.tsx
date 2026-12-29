/* @layer renderer-components @kind component */
import { useContext } from 'react';
import { OPTIONS_STEP_ID } from '@drizztdourden08/brock-randomizer/renderer';
import { OptionTabContext } from '@app/randomizer/wizard/option-tab-context';
import type { PanelTab } from '@app/views/DataManager/sub-components/profile-manager/RandomizerOptionsPanel.type';
import type { ModuleStepProps } from './ModuleStep.type';

const ModuleStep = ({ stepId, modules, values, update }: ModuleStepProps) => {
  const tabControl = useContext(OptionTabContext);
  const def = modules.find((module) => module.id === stepId);
  if (def === undefined) return null;
  const stored: unknown = values[def.slice];
  const value = typeof stored === 'object' && stored !== null ? stored : def.initial();
  const subStep = stepId === OPTIONS_STEP_ID && tabControl !== null
    ? { subStep: tabControl.tab, onSubStepChange: (id: string) => tabControl.setTab(id as PanelTab) }
    : {};
  return <def.Body value={value} values={values} {...subStep} onChange={(patch) => update({ [def.slice]: { ...value, ...patch } })} />;
};

export { ModuleStep };
