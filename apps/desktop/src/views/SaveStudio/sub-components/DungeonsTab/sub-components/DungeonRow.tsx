/* @layer renderer-components @kind component */
import { Button, Checkbox, Flex, TableCell, TableRow, Text } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { readField } from '@rotp/game-core';
import type { ChangeRequest } from '@rotp/game-core';
import { fieldName } from '../../../behavior/field-name';
import { setField } from '../../../behavior/set-field';
import { bossChange } from '../behavior/boss-change';
import { dungeonFieldId } from '../behavior/dungeon-field-id';
import { namedDungeonPlan } from '../behavior/named-dungeon-plan';
import type { DungeonRowProps } from '../DungeonsTab.type';
import { DungeonFlagCell } from './DungeonFlagCell';
import { DungeonKeysCell } from './DungeonKeysCell';

const DungeonRow = ({ row, block, readOnly, change }: DungeonRowProps) => {
  const t = useT();
  const { dungeon, name, boss, bossDone, prize, checksDone, checksTotal } = row;
  const edit = { block, readOnly, change };
  const { smallKey, smallKeyCount, bigKey, map, compass } = dungeon.items;
  const apply = (next: ChangeRequest | null): void => {
    if (next !== null) change(next);
  };

  return (
    <TableRow>
      <TableCell header>{name}</TableCell>
      <TableCell>
        <DungeonKeysCell {...edit} fieldId={smallKey === null ? null : dungeonFieldId(dungeon, 'small-keys')} total={smallKeyCount} />
      </TableCell>
      <TableCell align="center">
        <DungeonFlagCell {...edit} fieldId={bigKey === null ? null : dungeonFieldId(dungeon, 'big-key')} label={t('save-studio-dungeons:column.big-key')} />
      </TableCell>
      <TableCell align="center">
        <DungeonFlagCell {...edit} fieldId={map === null ? null : dungeonFieldId(dungeon, 'map')} label={t('save-studio-dungeons:column.map')} />
      </TableCell>
      <TableCell align="center">
        <DungeonFlagCell {...edit} fieldId={compass === null ? null : dungeonFieldId(dungeon, 'compass')} label={t('save-studio-dungeons:column.compass')} />
      </TableCell>
      <TableCell align="center">
        {boss === null ? <Text variant="caption" tone="muted">{t('save-studio-dungeons:cell.none')}</Text> : (
          <Checkbox
            checked={bossDone}
            disabled={readOnly}
            ariaLabel={t('save-studio-dungeons:column.boss')}
            onChange={(checked) => apply(bossChange(row, block, checked))}
          />
        )}
      </TableCell>
      <TableCell>
        {prize === null ? <Text variant="caption" tone="muted">{t('save-studio-dungeons:cell.none')}</Text> : (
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
