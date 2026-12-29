/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Stack, Toggle } from '@drizztdourden08/tessera/primitives';
import { CHEATS_WIDGET } from '@rotp/features';
import type { RaceAllow } from '@rotp/run-record';
import { ALLOW_KEYS } from '../RaceRulesStep.constants';
import type { RaceEditorProps } from '../RaceRulesStep.type';

const AllowEditor = ({ values, change }: RaceEditorProps) => {
  const t = useT();
  const { allow, widgets } = values.race;
  const setAllow = (key: keyof RaceAllow, on: boolean): void => change({
    allow: { ...allow, [key]: on },
    ...(key === 'cheats' && !on ? { widgets: widgets.filter((id) => id !== CHEATS_WIDGET) } : {}),
  });
  return (
    <Stack gap="md">
      {ALLOW_KEYS.map((key) => (
        <Toggle key={key} checked={allow[key] === true} onChange={(on) => setAllow(key, on)} label={t(`race:allow.${key}`)} description={t(`race:allow.${key}.description`)} />
      ))}
    </Stack>
  );
};

export { AllowEditor };
