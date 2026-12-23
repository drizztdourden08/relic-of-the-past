/* @layer renderer-components @kind component */
import { Button, Flex } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { BIT_ORDER } from '../RawTab.constants';
import type { ByteBitsProps } from '../RawTab.type';

/** The eight bits of a byte, the highest first. A press flips one. */
const ByteBits = ({ value, fixed, onSet }: ByteBitsProps) => {
  const t = useT();

  return (
    <Flex gap="2xs">
      {BIT_ORDER.map((bit) => {
        const on = (value & (1 << bit)) !== 0;
        return (
          <Button
            key={bit}
            size="xs"
            variant="secondary"
            active={on}
            aria-pressed={on}
            aria-label={t('save-studio-raw:byte.bit', { bit })}
            disabled={fixed}
            onClick={() => onSet(value ^ (1 << bit))}
          >
            {on ? '1' : '0'}
          </Button>
        );
      })}
    </Flex>
  );
};

export { ByteBits };
