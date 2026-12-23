/* @layer renderer-components @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import type { HexLegendProps } from '../HexGrid.type';
import '../HexGrid.css';

/** What the tints of a HexGrid mean: one chip per tint with its words, and the mark of a changed byte. */
const HexLegend = ({ label, entries, changedLabel }: HexLegendProps) => (
  <Box as="ul" className="hex-grid__legend" aria-label={label}>
    {entries.map(({ tint, label: words }) => (
      <Box as="li" key={tint} className="hex-grid__legend-entry">
        <Box className="hex-grid__chip" data-tint={tint} aria-hidden="true" />
        {words}
      </Box>
    ))}
    {changedLabel !== undefined && (
      <Box as="li" className="hex-grid__legend-entry">
        <Box className="hex-grid__chip" data-changed="true" aria-hidden="true" />
        {changedLabel}
      </Box>
    )}
  </Box>
);

export { HexLegend };
