/* @layer renderer-components @kind component */
import { Checkbox, Flex } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import type { PresetOptionsProps } from '../PresetPicker.type';

/** Where the preset starts: on the file as it is, or on an empty file that may keep its counters. */
const PresetOptions = ({ fresh, keep, onFresh, onKeep }: PresetOptionsProps) => {
  const t = useT();

  return (
    <Flex gap="md" align="center" wrap>
      <Checkbox checked={fresh} label={t('save-studio-presets:option.fresh')} onChange={onFresh} />
      <Checkbox checked={fresh && keep} disabled={!fresh} label={t('save-studio-presets:option.keep')} onChange={onKeep} />
    </Flex>
  );
};

export { PresetOptions };
