/* @layer shared-game @kind constants */
import { ORIGINAL_PRESET, WAY } from '../../setting-blocks/setting-words.constants';
import type { FieldValues, PickField, RangeField } from '../../setting-pattern';
import { groveChoice } from './grove-choice';
import { groveText } from './grove-text';

const isOn = ({ way }: FieldValues): boolean => way !== 'original';

const isPriced = (values: FieldValues): boolean => isOn(values) && values['price'] !== 'original' && values['price'] !== 'free';

const GROVE_WAY: PickField = { kind: 'pick', label: groveText('way'), of: [{ ...WAY.original, label: groveText('way.original') }, groveChoice('way', 'on')], start: 'original' };

const GROVE_OPENS: PickField = {
  kind: 'pick', label: groveText('opens'), of: ['start', 'flute', 'bird'].map((value) => groveChoice('opens', value)), start: 'start', shown: isOn,
};

const GROVE_RUPEES: RangeField = {
  kind: 'range', label: groveText('rupees'), help: groveText('rupees.help'), min: 0, max: 300, step: 5, start: [10, 50], shown: isPriced,
};

const NO_GROVE_PRESET = { ...ORIGINAL_PRESET, help: groveText('preset.original.help') } as const;

export { GROVE_OPENS, GROVE_RUPEES, GROVE_WAY, isOn, NO_GROVE_PRESET };
