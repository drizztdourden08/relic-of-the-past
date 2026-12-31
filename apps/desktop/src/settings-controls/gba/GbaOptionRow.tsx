/* @layer renderer-app @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { gbaChosenPatch, gbaKeyOf } from '@rotp/features';
import type { GbaValue } from '@rotp/features';
import { ControlRow } from '../ControlRow';
import type { GbaOptionRowProps } from './gba-controls.type';
import { gbaInput } from './gba-input';
import { gbaTextKey } from './gba-text-key';
import { useShownGbaValue } from './useShownGbaValue';

const GbaOptionRow = (props: GbaOptionRowProps) => {
  const { entry, settings, onChange, disabled } = props;
  const t = useT();
  const value = useShownGbaValue(settings, entry);
  const handleChange = (next: GbaValue): void => onChange(gbaChosenPatch(settings, entry, next));
  return (
    <ControlRow
      id={gbaKeyOf(entry)}
      title={t(gbaTextKey(`${entry.id}.label`))}
      description={t(gbaTextKey(`${entry.id}.description`))}
      hint={entry.isBuilt ? undefined : t('gba:in-work')}
      input={gbaInput(entry, value, handleChange, t)}
      disabled={disabled}
    />
  );
};

export { GbaOptionRow };
