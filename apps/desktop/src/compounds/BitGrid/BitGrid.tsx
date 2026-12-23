/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { Box, Pressable } from '@drizztdourden08/tessera/primitives';
import { bitMasks } from './behavior/bit-masks';
import { maskText } from './behavior/mask-text';
import type { BitGridProps } from './BitGrid.type';
import './BitGrid.css';

/** The bits of a byte or a word as named cells, the highest first. A press flips one bit. */
const BitGrid = ({ label, bits, value, base, readOnly = false, labelOf, owned, onToggle }: BitGridProps) => {
  const masks = useMemo(() => bitMasks(bits), [bits]);

  return (
    <Box className="bit-grid" role="group" aria-label={label}>
      {masks.map((mask) => {
        const on = (value & mask) !== 0;
        return (
          <Pressable
            key={mask}
            className="bit-grid__cell"
            aria-pressed={on}
            disabled={readOnly}
            data-changed={((value ^ base) & mask) !== 0 || undefined}
            data-owned={owned?.(mask) === true || undefined}
            onClick={() => onToggle(mask)}
          >
            <Box as="span" className="bit-grid__mask">{maskText(mask, bits)}</Box>
            <Box as="span" className="bit-grid__name">{labelOf(mask)}</Box>
          </Pressable>
        );
      })}
    </Box>
  );
};

export { BitGrid };
