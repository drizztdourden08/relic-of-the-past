/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { useT, useText } from '@drizztdourden08/brock-react';
import { DialogShell } from '@drizztdourden08/tessera/composites';
import { Button, Callout, Center, Icon, SegmentedControl, Spinner, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { spriteRefusalText } from '@app/storage/sprite-packs-store';
import { placeNames } from '../behavior/place-names';
import { useGamePreview } from '../behavior/useGamePreview';
import { PREVIEW_FAILURES, PREVIEW_SOURCES } from '../SpriteStudio.constants';
import { GameFrame } from './GameFrame';
import type { GamePreviewDialogProps } from './GamePreviewDialog.type';

const GamePreviewDialog = ({ pack, entry, startPreview, onClose }: GamePreviewDialogProps) => {
  const t = useT();
  const text = useText();
  const { place, refusal, failure, frame, source, show, startAgain } = useGamePreview({ startPreview, pack, entry });
  const [where = ''] = useMemo(() => placeNames(place ? [place.screen] : []), [place]);

  return (
    <DialogShell
      open
      size="lg"
      steady
      onClose={onClose}
      title={t('views-sprite-studio:preview.title', { name: entry.name })}
      headerExtra={<Text variant="caption" tone="muted">{where}</Text>}
      actions={(
        <>
          <SegmentedControl
            size="sm"
            aria-label={t('views-sprite-studio:preview.shown')}
            value={source}
            disabled={!place}
            options={PREVIEW_SOURCES.map((id) => ({ value: id, label: t(`views-sprite-studio:colors.source.${id}`) }))}
            onChange={(next) => void show(next)}
          />
          <Button variant="secondary" icon={<Icon name="rotate-ccw" />} disabled={!place} onClick={startAgain}>
            {t('views-sprite-studio:preview.again')}
          </Button>
          <Button variant="primary" onClick={onClose}>{t('views-sprite-studio:preview.close')}</Button>
        </>
      )}
    >
      <Stack gap="md">
        {failure && <Callout tone="danger">{t(PREVIEW_FAILURES[failure])}</Callout>}
        {refusal && <Callout tone="warning">{text(spriteRefusalText(refusal))}</Callout>}
        {place && !place.found && <Callout tone="warning">{t('views-sprite-studio:preview.notFound', { name: entry.name })}</Callout>}
        {!failure && !frame && <Center><Spinner label={t('views-sprite-studio:preview.starting')} /></Center>}
        {frame && <GameFrame image={frame} label={t('views-sprite-studio:preview.title', { name: entry.name })} />}
      </Stack>
    </DialogShell>
  );
};

export { GamePreviewDialog };
