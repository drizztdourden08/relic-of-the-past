/* @layer renderer-components @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import { OptionRow } from '@drizztdourden08/tessera/composites';
import { useText } from '@drizztdourden08/brock-react';
import { OptionDescription } from '../OptionDescription';
import { PoolImpactCell } from '../PoolImpactCell';
import type { RandomizerOptionRowProps } from './RandomizerOptionRow.type';
import { OptionControl } from './sub-components/OptionControl';
import './RandomizerOptionRow.css';

const RandomizerOptionRow = (props: RandomizerOptionRowProps) => {
  const text = useText();
  const { option, value, onChange, impact, disabled = false, note, readout = false } = props;
  const forced = note !== undefined && note !== '';

  return (
    <Box className="randomizer-option-row">
      <OptionRow
        label={text(option.displayName)}
        note={note}
        locked={disabled}
        forced={forced}
        control={<OptionControl option={option} value={value} frozen={disabled} readout={readout} onChange={onChange} />}
      />
      <Box className="randomizer-option-row__under">
        <OptionDescription description={option.details ?? option.description} className="randomizer-option-row__description" />
        {impact !== undefined && <PoolImpactCell cell={impact} />}
      </Box>
    </Box>
  );
};

export { RandomizerOptionRow };
