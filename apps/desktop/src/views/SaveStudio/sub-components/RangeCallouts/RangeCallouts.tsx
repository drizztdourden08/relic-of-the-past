/* @layer renderer-components @kind component */
import { Button, Callout, Stack } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { warningText } from '../../behavior/warning-text';
import type { RangeCalloutsProps } from './RangeCallouts.type';

const RangeCallouts = ({ warnings, readOnly, change }: RangeCalloutsProps) => {
  const t = useT();
  if (warnings.length === 0) return null;

  return (
    <Stack gap="xs">
      {warnings.map((warning) => {
        const { fieldId, offset, code, clear } = warning;
        return (
          <Callout
            key={`${fieldId ?? ''}:${offset}:${code}`}
            tone="warning"
            title={t('save-studio-items:section.range')}
            action={clear !== undefined && (
              <Button variant="secondary" size="xs" disabled={readOnly} onClick={() => change(clear)}>
                {t('save-studio-changes:warnings.clear')}
              </Button>
            )}
          >
            {warningText(warning)}
          </Callout>
        );
      })}
    </Stack>
  );
};

export { RangeCallouts };
