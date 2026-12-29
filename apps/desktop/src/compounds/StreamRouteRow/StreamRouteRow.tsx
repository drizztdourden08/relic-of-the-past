/* @layer renderer-components @kind component */
import { ListItemRow } from '@drizztdourden08/tessera/composites';
import { Status, Text, Toggle } from '@drizztdourden08/tessera/primitives';
import { STATE_TONES } from './StreamRouteRow.constants';
import type { StreamRouteRowProps } from './StreamRouteRow.type';

const StreamRouteRow = (props: StreamRouteRowProps) => {
  const { name, path, state, stateLabel, switchLabel, on, selected = false, locked = false, onSelect, onToggle } = props;
  const status = <Status tone={STATE_TONES[state]} pulse={state === 'starting'} dot size="sm">{stateLabel}</Status>;

  return (
    <ListItemRow
      name={name}
      meta={<Text variant="caption" tone="faint" mono>{path}</Text>}
      columns={[{ primary: status, align: 'end' }]}
      action={<Toggle aria-label={switchLabel} size="sm" checked={on} disabled={locked} onChange={onToggle} />}
      selected={selected}
      onClick={onSelect}
    />
  );
};

export { StreamRouteRow };
