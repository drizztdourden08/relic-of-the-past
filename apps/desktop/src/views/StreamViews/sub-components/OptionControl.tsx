/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Inline, NumberInput, Select, Toggle } from '@drizztdourden08/tessera/primitives';
import { plainLayoutId } from '@rotp/hud';
import { HudSizeToggle } from '@app/compounds/HudSizeToggle';
import { choicesOf } from '../behavior/choices-of';
import type { OptionControlProps } from '../StreamViews.type';

const OptionControl = ({ option, label, value, layouts, pads, onChange }: OptionControlProps) => {
  const t = useT();
  const choices = choicesOf(option, value, { t, layouts, pads });

  if (choices !== null && option.key === 'layout') {
    const layoutId = String(value);
    return (
      <Inline gap="sm" align="center">
        <Select aria-label={label} value={plainLayoutId(layoutId)} options={choices} onChange={onChange} />
        <HudSizeToggle layoutId={layoutId} onChange={onChange} />
      </Inline>
    );
  }
  if (choices !== null) {
    const asNumber = option.kind === 'number';
    return <Select aria-label={label} value={String(value)} options={choices} onChange={(next) => onChange(asNumber ? Number(next) : next)} />;
  }
  if (option.kind === 'number') return <NumberInput aria-label={label} value={Number(value)} min={option.min} max={option.max} onChange={onChange} />;
  return <Toggle aria-label={label} checked={value === true} onChange={onChange} />;
};

export { OptionControl };
