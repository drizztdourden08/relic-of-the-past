/* @layer renderer-components @kind component */
import { useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Button, Inline, Stack, Status, Text } from '@drizztdourden08/tessera/primitives';
import type { LayerReport } from '@rotp/languages';

type FitReportProps = { report: LayerReport };

const FitReport = ({ report }: FitReportProps) => {
  const t = useT();
  const [open, setOpen] = useState(false);
  const { unchanged, fits, rewrapped, fallback, lines, fallbackNames } = report;

  return (
    <Stack gap="sm">
      <Inline gap="sm" wrap>
        <Status tone="neutral" variant="pill">{t('data-manager:name-layers.fit.unchanged', { count: unchanged })}</Status>
        <Status tone="success" variant="pill">{t('data-manager:name-layers.fit.fits', { count: fits })}</Status>
        <Status tone="warning" variant="pill">{t('data-manager:name-layers.fit.rewrapped', { count: rewrapped })}</Status>
        <Status tone="danger" variant="pill">{t('data-manager:name-layers.fit.fallback', { count: fallback })}</Status>
      </Inline>
      {fallback > 0 && (
        <Text variant="caption" tone="muted">
          {t('data-manager:name-layers.fit.fallback-note', { names: fallbackNames.join(', ') })}
        </Text>
      )}
      {lines.length > 0 && (
        <Inline gap="sm">
          <Button variant="ghost" size="sm" onClick={() => setOpen((prev) => !prev)}>
            {t('data-manager:name-layers.fit.see-lines', { count: lines.length })}
          </Button>
        </Inline>
      )}
      {open && <Text variant="caption" mono>{lines.join(', ')}</Text>}
    </Stack>
  );
};

export { FitReport };
