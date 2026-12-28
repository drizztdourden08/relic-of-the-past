/* @layer site-kit @kind component */
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import type { SplitRowsProps } from './SplitRows.type';
import './SplitRows.css';

const SplitRows = (props: SplitRowsProps) => {
  const { rows, label, className } = props;
  return (
    <Box as="ol" aria-label={label} className={className ? `split-rows ${className}` : 'split-rows'}>
      {rows.map((row) => (
        <Box as="li" key={row.id} className="split-rows__row" data-reached={row.reached ? 'yes' : 'no'} data-pace={row.pace}>
          <Text as="span" className="split-rows__name">{row.name}</Text>
          <Text as="span" className="split-rows__gap" mono numeric>{row.gap ?? ''}</Text>
          <Text as="span" className="split-rows__time" mono numeric>{row.time ?? '-'}</Text>
        </Box>
      ))}
    </Box>
  );
};

export { SplitRows };
