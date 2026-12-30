/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Select, Stack } from '@drizztdourden08/tessera/primitives';
import { GLOW_EFFECTS, LONGEST_REACH, WIDEST_GLOW } from '../LightStudio.constants';
import { ColorRow } from './ColorRow';
import type { EntityLightFieldsProps } from './EntityLightFields.type';
import { SliderRow } from './SliderRow';

const EntityLightFields = ({ light, kind, onChange }: EntityLightFieldsProps) => {
  const t = useT();
  const { own, glow, share } = light;
  const setEffect = (value: string): void => {
    const effect = GLOW_EFFECTS.find((known) => known === value);
    if (glow && effect) onChange({ glow: { ...glow, effect } });
  };

  return (
    <Stack gap="sm">
      {kind && (
        <>
          <SliderRow label={t('light-studio:lamp.strength')} value={share} min={0} max={2} step={0.05} onChange={(next) => onChange({ share: next })} />
          <ColorRow label={t('light-studio:lamp.color')} color={own.color ?? kind.color} onChange={(color) => onChange({ own: { ...own, color } })} />
          <SliderRow label={t('light-studio:lamp.radius')} value={own.reach ?? kind.reach} min={8} max={LONGEST_REACH} onChange={(reach) => onChange({ own: { ...own, reach } })} />
        </>
      )}
      {glow && (
        <>
          <Select
            size="sm" aria-label={t('light-studio:entity.effect')} value={glow.effect} onChange={setEffect}
            options={GLOW_EFFECTS.map((value) => ({ value, label: t(`light-studio:glowEffect.${value}`) }))}
          />
          <SliderRow label={t('light-studio:entity.glow')} value={glow.strength} min={0} max={2} step={0.05} onChange={(strength) => onChange({ glow: { ...glow, strength } })} />
          <ColorRow label={t('light-studio:entity.glowColor')} color={glow.color} onChange={(color) => onChange({ glow: { ...glow, color } })} />
          <SliderRow label={t('light-studio:entity.glowSize')} value={glow.spread} min={0} max={WIDEST_GLOW} onChange={(spread) => onChange({ glow: { ...glow, spread } })} />
        </>
      )}
    </Stack>
  );
};

export { EntityLightFields };
