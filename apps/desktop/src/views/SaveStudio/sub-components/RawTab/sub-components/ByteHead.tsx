/* @layer renderer-components @kind component */
import { useCallback } from 'react';
import { CopyButton, InlineEdit } from '@drizztdourden08/tessera/composites';
import { Flex, Text } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { hexOffset } from '../../../behavior/hex-offset';
import { HEX_RADIX } from '../../../SaveStudio.constants';
import { hexValue } from '../behavior/hex-value';
import { lockedAt } from '../behavior/locked-at';
import { wramAddress } from '../behavior/wram-address';
import { BYTE_DIGITS, HEX_BYTE } from '../RawTab.constants';
import type { ByteHeadProps } from '../RawTab.type';

/** The selected byte by offset and address, with its value as two hex digits that can be typed over. */
const ByteHead = ({ offset, value, fixed, onSet }: ByteHeadProps) => {
  const t = useT();
  const check = useCallback(
    (typed: string) => (HEX_BYTE.test(typed.trim()) ? undefined : t('save-studio-raw:byte.invalid')),
    [t],
  );

  return (
    <>
      <Flex gap="sm" align="center">
        <Text mono numeric>{hexOffset(offset)}</Text>
        <InlineEdit
          dense
          label={t('save-studio-raw:byte.value')}
          value={hexValue(value, BYTE_DIGITS)}
          disabled={fixed}
          validate={check}
          onCommit={(typed) => onSet(Number.parseInt(typed.trim(), HEX_RADIX))}
        />
        <CopyButton size="xs" text={hexOffset(offset)} label={t('save-studio-raw:byte.copy')} />
      </Flex>
      <Text variant="caption" tone="muted">{t('save-studio-raw:byte.wram', { address: wramAddress(offset) })}</Text>
      {lockedAt(offset) && <Text variant="caption" tone="muted">{t('save-studio-raw:byte.locked')}</Text>}
    </>
  );
};

export { ByteHead };
