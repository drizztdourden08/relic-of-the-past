/* @layer renderer-components @kind component */
import { Button, Checkbox, Flex, TableCell, TableRow, Text } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { checksChange } from '../../../behavior/checks-change';
import { refusalText } from '../../../behavior/refusal-text';
import { toggleChange } from '../../../behavior/toggle-change';
import { useApplyChange } from '../../../behavior/useApplyChange';
import { UP_TO_KEY } from '../StoryTab.constants';
import { useFillNeeds } from '../behavior/useFillNeeds';
import type { StoryRowProps } from '../StoryTab.type';

const StoryRow = ({ row, upTo, base, block, readOnly, change }: StoryRowProps) => {
  const t = useT();
  const { check, name, done, refusal, needs, met, fillable } = row;
  const { fill, left } = useFillNeeds({ row, block, base, change });
  const apply = useApplyChange({ change });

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
        {left !== null && <Text as="p" variant="caption" tone="danger" role="status">{left}</Text>}
      </TableCell>
      <TableCell>
        <Flex gap="xs">
          {fillable && (
            <Button variant="secondary" size="xs" disabled={readOnly} onClick={fill}>{t('save-studio-story:row.fill')}</Button>
          )}
          {upTo !== null && !done && (
            <Button
              variant="ghost"
              size="xs"
              disabled={readOnly}
              onClick={() => apply(checksChange({ checks: upTo, done: true, block, labelKey: UP_TO_KEY, labelArgs: { name } }))}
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
