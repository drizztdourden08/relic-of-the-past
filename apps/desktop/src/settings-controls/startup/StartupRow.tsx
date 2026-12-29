/* @layer renderer-app @kind component */
import { useProfilesStore, useText } from '@drizztdourden08/brock-react';
import { useStreamerMode } from '@app/hooks/useStreamerMode';
import { useStartupOptionsStore } from '@app/stores/startup-options-store';
import { ControlRow } from '../ControlRow';
import { buildStartupInput } from './behavior/build-startup-input';
import { isStartupRowDisabled } from './behavior/is-startup-row-disabled';
import { useManualSaveNames } from './behavior/useManualSaveNames';
import { STARTUP_ROWS } from './startup.constants';
import type { StartupRowProps } from './startup.type';

const StartupRow = ({ settingKey }: StartupRowProps) => {
  const text = useText();
  const streaming = useStreamerMode();
  const options = useStartupOptionsStore((state) => state.options);
  const patch = useStartupOptionsStore((state) => state.patch);
  const profiles = useProfilesStore((state) => state.profiles);
  const saveNames = useManualSaveNames(options.profile);
  const { label, description } = STARTUP_ROWS[settingKey];
  const input = buildStartupInput({ key: settingKey, options, patch, profiles, saveNames, streaming, text });
  return <ControlRow id={settingKey} title={text(label)} description={text(description)} input={input} disabled={isStartupRowDisabled(settingKey, options)} />;
};

export { StartupRow };
