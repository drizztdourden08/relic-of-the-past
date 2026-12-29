/* @layer renderer-components @kind component */
import { buildOptionsSnapshot } from '@rotp/randomizer';
import { choicesOfSnapshot } from '@app/hooks/randomizer/choices-of-snapshot';
import { OptionPresets } from '@app/views/OptionPresets';
import { CapacityTabBody } from './CapacityTabBody';
import { OptionGroupList } from './OptionGroupList';
import { SettingBlocks } from './SettingBlocks';
import { TabLeadBlocks } from './TabLeadBlocks';
import { TabPresetBar } from './TabPresetBar';
import { TabTrailBlocks } from './TabTrailBlocks';
import { listViewOf } from './list-view-of';
import { optionTabContextOf } from './option-tab-context-of';
import type { OptionTabBodyProps } from './OptionTabBody.type';

const OptionTabBody = (props: OptionTabBodyProps) => {
  const { tab, groups, values, seed, valueOf, cellOf, notes, fillerHeadroom, onRowChange, onChange } = props;

  const context = optionTabContextOf(props);
  const { choices, rule, capacity, walletFloor, readout, edit } = context;

  if (tab === 'presets') {
    return <OptionPresets values={values} onApply={edit((next: typeof values) => choicesOfSnapshot(buildOptionsSnapshot(next), seed))} />;
  }

  if (tab === 'capacity') {
    return (
      <>
        <TabPresetBar tab={tab} context={context} />
        <CapacityTabBody
          choices={choices}
          rule={rule}
          capacity={capacity}
          walletFloor={walletFloor}
          notes={notes}
          fillerHeadroom={fillerHeadroom}
          onChange={onChange}
        />
      </>
    );
  }

  const list = listViewOf(tab, context, groups, valueOf);

  return (
    <>
      <TabPresetBar tab={tab} context={context} />
      <TabLeadBlocks tab={tab} context={context} />
      <OptionGroupList
        groups={list.groups}
        valueOf={list.valueOf}
        cellOf={cellOf}
        frozenKeys={list.frozenKeys}
        notes={list.notes}
        onRowChange={onRowChange}
        readout={readout}
        live
      />
      <SettingBlocks tab={tab} context={context} />
      <TabTrailBlocks tab={tab} context={context} />
    </>
  );
};

export { OptionTabBody };
