/* @layer site-kit @kind component */
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import type { RunCardProps } from './RunCard.type';
import './RunCard.css';

const RunCard = (props: RunCardProps) => {
  const { card, className } = props;
  const { heading, badge, title, clock, facts, chips, codeLabel, code } = card;
  return (
    <Box as="article" aria-label={heading} className={className ? `run-card ${className}` : 'run-card'}>
      <Box className="run-card__head">
        <Text as="span" variant="overline">{heading}</Text>
        <Text as="span" variant="overline" tone="faint">{badge}</Text>
      </Box>
      {title !== null && <Text as="p" className="run-card__title">{title}</Text>}
      {clock !== null && (
        <Box className="run-card__clock">
          <Text as="span" className="run-card__large" mono numeric>{clock.large}</Text>
          <Text as="span" tone="faint" mono numeric>{clock.small}</Text>
        </Box>
      )}
      <Box as="dl" className="run-card__facts">
        {facts.map((fact) => (
          <Box key={fact.label} className="run-card__fact">
            <Text as="dt" variant="caption" tone="faint">{fact.label}</Text>
            <Text as="dd" className="run-card__value">{fact.value}</Text>
          </Box>
        ))}
      </Box>
      {chips.length > 0 && (
        <Box as="ul" className="run-card__chips">
          {chips.map((chip) => <Text as="li" key={chip} variant="caption" className="run-card__chip">{chip}</Text>)}
        </Box>
      )}
      <Box className="run-card__code">
        <Text as="span" variant="caption" tone="faint">{codeLabel}</Text>
        <Text as="span" className="run-card__code-text" mono>{code}</Text>
      </Box>
    </Box>
  );
};

export { RunCard };
