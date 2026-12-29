/* @layer renderer-components @kind component */
import { StudioLayout } from '@drizztdourden08/tessera/composites';
import { Box, SegmentedControl } from '@drizztdourden08/tessera/primitives';
import type { PhoneColumnsProps } from './PhoneColumns.type';
import './PhoneColumns.css';

const PhoneColumns = <T extends string>({ label, columns, column, onColumn, banner }: PhoneColumnsProps<T>) => {
  const shown = columns.find(({ id }) => id === column);
  const picker = {
    id: 'column',
    label,
    content: (
      <SegmentedControl
        size="sm"
        aria-label={label}
        value={column}
        options={columns.map(({ id, title }) => ({ value: id, label: title }))}
        onChange={onColumn}
      />
    ),
  };

  return (
    <StudioLayout editorLabel={shown?.title ?? label} banner={banner} toolbar={[picker, ...shown?.tools ?? []]} compactToolbar>
      <Box key={column} className="phone-columns__column">{shown?.content}</Box>
    </StudioLayout>
  );
};

export { PhoneColumns };
