/* @layer renderer-components @kind component */
import { Button, Center, EmptyState, Flex, Icon, Spinner, Stack, Status } from '@drizztdourden08/tessera/primitives';
import { ListItemList, ListItemRow } from '@drizztdourden08/tessera/composites';
import { useT } from '@drizztdourden08/brock-react';
import { SlotStatusChip } from '../SlotStatusChip';
import { SLOT_LIST_SHAPE } from './SlotList.constants';
import type { SlotListProps } from './SlotList.type';

const SlotList = ({ groups, loading, selected, onSelect, onCreate }: SlotListProps) => {
  const t = useT();

  if (loading) return <Center><Spinner /></Center>;
  if (groups.length === 0) return <EmptyState message={t('save-studio:list.empty')} />;

  return (
    <Stack gap="md">
      {groups.map(({ profile, locked, slots }) => (
        <ListItemList
          key={profile.id}
          shape={SLOT_LIST_SHAPE}
          heading={(
            <Flex gap="xs" align="center">
              {profile.name}
              {locked && <Status tone="info" size="sm">{t('save-studio:status.in-play')}</Status>}
            </Flex>
          )}
        >
          {slots.map((entry) => {
            const target = { profileId: profile.id, slot: entry.slot };
            const file = entry.slot + 1;
            const canCreate = entry.status === 'empty' && !locked;
            return (
              <ListItemRow
                key={entry.slot}
                icon={<Icon name="save" />}
                name={entry.name ?? t('save-studio:slot.empty')}
                meta={entry.facts === null
                  ? t('save-studio:slot.file', { file })
                  : t('save-studio:slot.meta', { file, hearts: entry.facts.hearts })}
                columns={[{ primary: <SlotStatusChip status={entry.status} />, align: 'end' }]}
                selected={selected?.profileId === profile.id && selected.slot === entry.slot}
                onClick={() => onSelect(target)}
                actionVisibility="always"
                action={canCreate ? (
                  <Button variant="ghost" size="xs" onClick={() => onCreate(target)}>
                    {t('save-studio:slot.new')}
                  </Button>
                ) : undefined}
              />
            );
          })}
        </ListItemList>
      ))}
    </Stack>
  );
};

export { SlotList };
