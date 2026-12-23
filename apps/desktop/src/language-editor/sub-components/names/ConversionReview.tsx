/* @layer renderer-components @kind component */
import { useCallback } from 'react';
import { Box, Button, Center, Spinner, Text } from '@drizztdourden08/tessera/primitives';
import { DialogShell } from '@drizztdourden08/tessera/composites';
import { ConversionTable } from '@rotp/design/packs';
import { useT } from '@drizztdourden08/brock-react';
import { useReviewWords } from '../../behavior/names';
import type { ConversionReviewProps } from './names-pane.type';

const ConversionReview = (props: ConversionReviewProps) => {
  const { conversion } = props;
  const {
    open, scanning, rows, hidden, filter, formOptions, chosen, close, confirm, setFilter, setAccepted, setFormOf,
  } = conversion;
  const t = useT();
  const words = useReviewWords();
  const handleConfirm = useCallback(() => { void confirm(); }, [confirm]);

  const actions = (
    <>
      <Button variant="tertiary" onClick={close}>{t('language-editor:convert.cancel')}</Button>
      <Button variant="primary" disabled={chosen === 0} onClick={handleConfirm}>
        {t('language-editor:convert.apply', { count: chosen })}
      </Button>
    </>
  );

  return (
    <DialogShell open={open} onClose={close} size="lg" title={t('language-editor:convert.title')} actions={actions}>
      {scanning ? <Center><Spinner /></Center> : (
        <Box className="conversion-review">
          <ConversionTable
            rows={rows}
            filter={filter}
            forms={formOptions}
            words={words.conversion}
            onFilterChange={setFilter}
            onAccept={setAccepted}
            onFormChange={setFormOf}
          />
          {hidden > 0 ? (
            <Text as="p" variant="caption" tone="muted">{t('language-editor:convert.capped', { count: hidden })}</Text>
          ) : null}
          <Text as="p" variant="caption" tone="muted">{t('language-editor:convert.note')}</Text>
        </Box>
      )}
    </DialogShell>
  );
};

export { ConversionReview };
