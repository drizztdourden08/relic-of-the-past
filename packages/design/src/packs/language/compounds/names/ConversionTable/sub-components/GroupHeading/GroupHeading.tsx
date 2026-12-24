/* @layer renderer-components @kind component */
import { useCallback } from 'react';
import { Box, Checkbox, Icon, Pressable, Status, Text } from '@drizztdourden08/tessera/primitives';
import type { GroupHeadingProps } from '../../ConversionTable.type';

const GroupHeading = (props: GroupHeadingProps) => {
  const { group, open, words, onToggle, onAccept } = props;
  const { key, title, rows } = group;
  const ticked = rows.filter((row) => row.accepted).length;
  const doubtful = rows.filter((row) => !row.sure).length;

  const handleAccept = useCallback((checked: boolean) => {
    onAccept(rows.map((row) => row.id), checked);
  }, [onAccept, rows]);
  const handleToggle = useCallback(() => onToggle(key), [onToggle, key]);

  return (
    <Box className="conversion-table__heading">
      <Checkbox
        checked={ticked === rows.length}
        indeterminate={ticked > 0 && ticked < rows.length}
        ariaLabel={words.useAll(title)}
        onChange={handleAccept}
      />
      <Pressable type="button" className="conversion-table__fold" aria-expanded={open} onClick={handleToggle}>
        <Icon name={open ? 'chevron-down' : 'chevron-right'} aria-hidden />
        <Text as="strong">{title}</Text>
        <Text as="span" variant="caption" tone="muted">{words.ticked(ticked, rows.length)}</Text>
      </Pressable>
      {doubtful > 0 ? <Status tone="warning">{words.toCheck(doubtful)}</Status> : null}
    </Box>
  );
};

export { GroupHeading };
