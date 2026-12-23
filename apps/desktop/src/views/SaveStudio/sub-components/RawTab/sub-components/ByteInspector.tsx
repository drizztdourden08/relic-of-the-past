/* @layer renderer-components @kind component */
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { fieldsAtOffset } from '@rotp/game-core';
import { StudioSection } from '@app/studio';
import { lockedAt } from '../behavior/locked-at';
import { useByteSet } from '../behavior/useByteSet';
import type { ByteInspectorProps } from '../RawTab.type';
import { ByteBits } from './ByteBits';
import { ByteField } from './ByteField';
import { ByteHead } from './ByteHead';

/** What the selected byte is: its offset and value, its bits, and every field that names it. */
const ByteInspector = ({ offset, block, readOnly, change, onGoTo, tabOf }: ByteInspectorProps) => {
  const t = useT();
  const at = offset ?? 0;
  const set = useByteSet({ block, offset: at, readOnly, change });
  const fields = fieldsAtOffset(at);
  const fixed = readOnly || lockedAt(at);
  const value = block[at] ?? 0;

  if (offset === null) {
    return (
      <Box as="aside" className="save-studio__raw-byte" aria-label={t('save-studio-raw:byte.title')}>
        <StudioSection title={t('save-studio-raw:byte.title')}>
          <Text tone="muted">{t('save-studio-raw:byte.none')}</Text>
        </StudioSection>
      </Box>
    );
  }

  return (
    <Box as="aside" className="save-studio__raw-byte" aria-label={t('save-studio-raw:byte.title')}>
      <StudioSection title={t('save-studio-raw:byte.title')}>
        <ByteHead offset={offset} value={value} fixed={fixed} onSet={set} />
      </StudioSection>
      <StudioSection title={t('save-studio-raw:byte.bits')}>
        <ByteBits value={value} fixed={fixed} onSet={set} />
      </StudioSection>
      <StudioSection title={t('save-studio-raw:byte.fields')}>
        {fields.length === 0 && <Text tone="muted">{t('save-studio-raw:field.unnamed')}</Text>}
        {fields.map((field) => (
          <ByteField key={field.id} field={field} block={block} readOnly={readOnly} change={change} onGoTo={onGoTo} tabOf={tabOf} />
        ))}
      </StudioSection>
    </Box>
  );
};

export { ByteInspector };
