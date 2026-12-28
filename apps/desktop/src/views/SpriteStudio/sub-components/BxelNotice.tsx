/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import type { BxelRefusal } from '@rotp/packs';
import { Button, Callout, Flex, Stack, Text } from '@drizztdourden08/tessera/primitives';
import type { BxelNoticeProps } from './BxelNotice.type';

const BxelNotice = ({ target, follow, bxel }: BxelNoticeProps) => {
  const t = useT();
  const { sent, returned } = follow;
  const taken = returned?.taken.length ?? 0;
  const refused = returned?.refused ?? [];

  const nameOf = ({ pose, fileName }: BxelRefusal): string => {
    const index = target.poses.findIndex((candidate) => candidate.id === pose);
    return index < 0 ? fileName : t('views-sprite-studio:poses.name', { number: index + 1 });
  };

  return (
    <Callout
      tone={refused.length > 0 ? 'warning' : 'info'}
      title={t('views-sprite-studio:bxel.sent', sent)}
      action={(
        <Flex gap="sm">
          {taken > 0 && <Button size="sm" variant="danger" onClick={bxel.takeBack}>{t('views-sprite-studio:bxel.takeBack')}</Button>}
          <Button size="sm" variant="secondary" onClick={bxel.stopFollowing}>{t('views-sprite-studio:bxel.stop')}</Button>
        </Flex>
      )}
    >
      <Stack gap="xs">
        <Text variant="caption">{returned ? t('views-sprite-studio:bxel.saved', { count: taken }) : t('views-sprite-studio:bxel.waiting')}</Text>
        {refused.map((refusal) => (
          <Text key={`${refusal.fileName}/${refusal.pose ?? ''}`} variant="caption">
            {t(`views-sprite-studio:bxel.refused.${refusal.reason}`, { name: nameOf(refusal) })}
          </Text>
        ))}
      </Stack>
    </Callout>
  );
};

export { BxelNotice };
