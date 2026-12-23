/* @layer renderer-components @kind component */
import { Button, Callout, Stack } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { warningText } from '../../../behavior/warning-text';
import { CLEAR_KEY, RANGE_TITLE_KEY } from '../WorldTab.constants';
import type { WorldCalloutsProps } from '../WorldTab.type';

/** One banner per value of this tab the game never writes, with the action that puts the nearest valid value back. */
const WorldCallouts = ({ warnings, readOnly, change }: WorldCalloutsProps) => {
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
            title={t(RANGE_TITLE_KEY)}
            action={clear !== undefined && (
              <Button variant="secondary" size="xs" disabled={readOnly} onClick={() => change(clear)}>
                {t(CLEAR_KEY)}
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

export { WorldCallouts };
