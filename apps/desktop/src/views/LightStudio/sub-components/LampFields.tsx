/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { NumberField } from '@drizztdourden08/tessera/composites';
import { Flex, Stack } from '@drizztdourden08/tessera/primitives';
import { LONGEST_FRONT, LONGEST_REACH } from '../LightStudio.constants';
import { ColorRow } from './ColorRow';
import type { LampFieldsProps } from './ObjectLamps.type';
import { SliderRow } from './SliderRow';

const LampFields = ({ lamp, onChange, isPlaceShown = false }: LampFieldsProps) => {
  const t = useT();

  return (
    <Stack gap="sm">
      {isPlaceShown && (
        <Flex gap="sm">
          <NumberField size="sm" label={t('light-studio:lamp.x')} value={lamp.x} onChange={(x) => onChange({ x })} />
          <NumberField size="sm" label={t('light-studio:lamp.y')} value={lamp.y} onChange={(y) => onChange({ y })} />
        </Flex>
      )}
      <ColorRow label={t('light-studio:lamp.color')} color={lamp.color} onChange={(color) => onChange({ color })} />
      <SliderRow label={t('light-studio:lamp.strength')} value={lamp.strength} min={0} max={3} step={0.05} onChange={(strength) => onChange({ strength })} />
      <SliderRow label={t('light-studio:lamp.radius')} value={lamp.radius} min={8} max={LONGEST_REACH} onChange={(radius) => onChange({ radius })} />
      <SliderRow label={t('light-studio:lamp.height')} value={lamp.height} min={0} max={LONGEST_FRONT} onChange={(height) => onChange({ height })} />
    </Stack>
  );
};

export { LampFields };
