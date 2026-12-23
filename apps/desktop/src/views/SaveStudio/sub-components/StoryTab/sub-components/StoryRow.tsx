/* @layer renderer-components @kind component */
import { Button, Checkbox, Flex, TableCell, TableRow, Text } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import type { NewChange } from '@rotp/game-core';
import { checksChange } from '../../../behavior/checks-change';
import { refusalText } from '../../../behavior/refusal-text';
import { toggleChange } from '../../../behavior/toggle-change';
import { FILL_KEY, UP_TO_KEY } from '../StoryTab.constants';
import type { StoryRowProps } from '../StoryTab.type';

/**
 * One event: done or not, what it needs, and the two actions that bring the file to it.
 * An event the studio cannot write shows its state and the reason, with no box to tick.
 */
const StoryRow = ({ row, upTo, block, readOnly, change }: StoryRowProps) => {
  const t = useT();
  const { check, name, done, refusal, needs, met, missing } = row;
  const apply = (next: NewChange | null): void => {
    if (next !== null) change(next);
  };
  const labelArgs = { name };

  return (
    <TableRow>
      <TableCell>
        <Checkbox
          checked={done}
          disabled={readOnly || refusal !== null}
          label={name}
          help={refusal === null ? undefined : refusalText(refusal)}
          onChange={(checked) => apply(toggleChange(check, block, checked))}
        />
      </TableCell>
      <TableCell>
        <Text variant="caption" tone={met ? 'muted' : 'warning'}>{needs}</Text>
      </TableCell>
      <TableCell>
        <Flex gap="xs">
          {missing.length > 0 && (
            <Button
              variant="secondary"
              size="xs"
              disabled={readOnly}
              onClick={() => apply(checksChange({ checks: missing, done: true, block, labelKey: FILL_KEY, labelArgs }))}
            >
              {t('save-studio-story:row.fill')}
            </Button>
          )}
          {upTo !== null && !done && (
            <Button
              variant="ghost"
              size="xs"
              disabled={readOnly}
              onClick={() => apply(checksChange({ checks: upTo, done: true, block, labelKey: UP_TO_KEY, labelArgs }))}
            >
              {t('save-studio-story:row.up-to')}
            </Button>
          )}
        </Flex>
      </TableCell>
    </TableRow>
  );
};

export { StoryRow };
