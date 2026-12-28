/* @layer renderer-components @kind component */
import { Box, ColorSwatch } from '@drizztdourden08/tessera/primitives';
import type { ColorSwatchesProps } from './ColorSwatches.type';

const ColorSwatches = ({ row, selected, labelOf, isUsable, onPick }: ColorSwatchesProps) => (
  <Box className="sprite-studio__swatches">
    {row.map((color, index) => (
      <ColorSwatch
        key={labelOf(index)}
        size="sm"
        color={color}
        aria-label={labelOf(index)}
        transparent={index === 0}
        unused={index > 0 && !isUsable(index)}
        selected={selected === index}
        disabled={index > 0 && !isUsable(index)}
        onClick={() => onPick(index)}
      />
    ))}
  </Box>
);

export { ColorSwatches };
