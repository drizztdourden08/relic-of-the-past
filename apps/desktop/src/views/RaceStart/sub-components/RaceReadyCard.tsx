/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, Callout, Card, Stack, Text } from '@drizztdourden08/tessera/primitives';
import type { RaceReadyCardProps } from '../RaceStart.type';

const RaceReadyCard = ({ name, code, mismatch, madeWith, pauseStops, onReady, onCopy }: RaceReadyCardProps) => {
  const t = useT();
  const fits = mismatch.length === 0;
  return (
    <Card className="race-start__card">
      <Stack gap="md" align="center">
        <Text variant="overline" tone="faint">{t('race:title')}</Text>
        <Text as="h2" variant="title">{name}</Text>
        <Stack gap="2xs" align="center">
          <Text variant="caption" tone="faint">{t('race:code.label')}</Text>
          <Text className="race-start__code" mono>{code}</Text>
        </Stack>
        {mismatch.map((problem) => <Callout key={problem} tone="warning">{t(`race:mismatch.${problem}`, { version: madeWith })}</Callout>)}
        {fits && <Text as="p" variant="caption" tone="faint">{pauseStops ? t('race:start.note-pause') : t('race:start.note')}</Text>}
        {fits
          ? <Button variant="primary" autoFocus onClick={onReady}>{t('race:start.ready')}</Button>
          : <Button variant="primary" onClick={onCopy}>{t('race:copy')}</Button>}
      </Stack>
    </Card>
  );
};

export { RaceReadyCard };
