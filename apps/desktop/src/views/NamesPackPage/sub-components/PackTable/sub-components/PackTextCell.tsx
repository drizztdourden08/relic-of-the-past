/* @layer renderer-components @kind component */
import { useCallback } from 'react';
import { InlineEdit } from '@drizztdourden08/tessera/composites';
import { Text } from '@drizztdourden08/tessera/primitives';
import type { PackTextCellProps } from '../PackTable.type';

const PackTextCell = ({ value, label, placeholder, issue, disabled, onCommit }: PackTextCellProps) => {
  const renderIssue = useCallback((text: string) => (
    <Text as="span" tone="danger" title={issue ?? undefined}>{text}</Text>
  ), [issue]);

  return (
    <InlineEdit
      dense
      className="pack-table__cell"
      value={value}
      label={label}
      placeholder={placeholder}
      disabled={disabled}
      renderValue={issue === null ? undefined : renderIssue}
      onCommit={onCommit}
    />
  );
};

export { PackTextCell };
