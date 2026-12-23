/* @layer renderer-components @kind component */
import { Button, Checkbox, Flex, TableCell, TableRow } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { readField } from '@rotp/game-core';
import { fieldName } from '../../../behavior/field-name';
import { setField } from '../../../behavior/set-field';
import { useApplyChange } from '../../../behavior/useApplyChange';
import { bossChange } from '../behavior/boss-change';
import { dungeonFieldId } from '../behavior/dungeon-field-id';
import { namedDungeonPlan } from '../behavior/named-dungeon-plan';
import { FLAG_PARTS } from '../DungeonsTab.constants';
import type { DungeonRowProps } from '../DungeonsTab.type';
import { DungeonFlagCell } from './DungeonFlagCell';
import { DungeonKeysCell } from './DungeonKeysCell';
import { NoneText } from './NoneText';

const DungeonRow = ({ row, block, readOnly, change }: DungeonRowProps) => {
  const t = useT();
  const apply = useApplyChange({ change });
  const { dungeon, name, boss, bossDone, prize, checksDone, checksTotal } = row;
  const { items } = dungeon;
  const edit = { block, readOnly, change };

  return (
    <TableRow>
      <TableCell header>{name}</TableCell>
      <TableCell>
        <DungeonKeysCell {...edit} fieldId={items.smallKey === null ? null : dungeonFieldId(dungeon, 'small-keys')} total={items.smallKeyCount} />
      </TableCell>
      {FLAG_PARTS.map(({ part, item, labelKey }) => (
        <TableCell key={part} align="center">
          <DungeonFlagCell {...edit} fieldId={items[item] === null ? null : dungeonFieldId(dungeon, part)} label={t(labelKey)} />
        </TableCell>
      ))}
      <TableCell align="center">
        {boss === null ? <NoneText /> : (
          <Checkbox
            checked={bossDone}
            disabled={readOnly}
            ariaLabel={t('save-studio-dungeons:column.boss')}
            onChange={(checked) => apply(bossChange(row, block, checked))}
          />
        )}
      </TableCell>
      <TableCell>
        {prize === null ? <NoneText /> : (
          <Checkbox
            checked={readField(block, prize) !== 0}
            disabled={readOnly}
            label={fieldName(prize)}
            onChange={(checked) => apply(setField(block, prize.id, checked ? 1 : 0))}
          />
        )}
      </TableCell>
      <TableCell>{t('save-studio-dungeons:cell.count', { done: checksDone, total: checksTotal })}</TableCell>
      <TableCell>
        <Flex gap="xs">
          <Button variant="secondary" size="xs" disabled={readOnly} onClick={() => apply(namedDungeonPlan(row, 'complete', block))}>
            {t('save-studio-dungeons:row.complete')}
          </Button>
          <Button variant="ghost" size="xs" disabled={readOnly} onClick={() => apply(namedDungeonPlan(row, 'reset', block))}>
            {t('save-studio-dungeons:row.reset')}
          </Button>
        </Flex>
      </TableCell>
    </TableRow>
  );
};

export { DungeonRow };
