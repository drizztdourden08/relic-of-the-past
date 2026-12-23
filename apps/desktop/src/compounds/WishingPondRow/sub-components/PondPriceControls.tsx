/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Select, Slider } from '@drizztdourden08/tessera/primitives';
import { ValueTag } from '@drizztdourden08/tessera/composites';
import { JumpChipsEditor } from '../../JumpChipsEditor';
import { choiceLabelOf, stepsLabelOf } from '@app/hooks/randomizer/option-labels';
import { PondOptionLine } from './PondOptionLine';
import type { PondControlsProps, PondRowState } from '../WishingPondRow.type';

const PondPriceControls = (props: PondControlsProps) => {
  const t = useT();
  const throwsLabel = (count: number): string => t('compounds:wishing-pond-row.throws-count', { count });
  const { model, readOnly, readout = false, onChange } = props;
  const { state, curveOptions, maxThrows } = model;
  const [low, high] = state.range;
  const span = high - low;
  const throws = Math.min(Math.max(state.throws, 1), maxThrows);
  const curveLabel = choiceLabelOf(curveOptions, state.curve);

  return (
    <>
      <PondOptionLine label={t('compounds:wishing-pond-row.throws-the-pond-sells')}>
        {readout ? <ValueTag value={throwsLabel(throws)} /> : (
          <Slider
            value={throws}
            min={1}
            max={maxThrows}
            step={1}
            disabled={readOnly}
            formatValue={throwsLabel}
            onChange={(next) => onChange({ throws: next })}
          />
        )}
      </PondOptionLine>
      <PondOptionLine label={t('compounds:wishing-pond-row.price-curve')}>
        {readout ? <ValueTag value={curveLabel} /> : (
          <Select
            size="sm"
            value={state.curve}
            options={curveOptions}
            disabled={readOnly}
            onChange={(curve) => onChange({ curve: curve as PondRowState['curve'] })}
          />
        )}
      </PondOptionLine>
      {state.curve === 'free' && (
        <PondOptionLine label={t('compounds:wishing-pond-row.price-steps')}>
          {readout ? <ValueTag value={stepsLabelOf(state.jumps)} /> : (
            <JumpChipsEditor
              jumps={state.jumps}
              span={span}
              disabled={readOnly}
              onChange={(jumps) => onChange({ jumps })}
            />
          )}
        </PondOptionLine>
      )}
    </>
  );
};

export { PondPriceControls };
