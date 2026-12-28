/* @layer renderer-components @kind component */
import { Box, Pressable, Status, Text } from '@drizztdourden08/tessera/primitives';
import type { TargetCardProps } from './TargetCard.type';
import './TargetCard.css';

const TargetCard = (props: TargetCardProps) => {
  const { name, detail, status, gameArt, newArt, replaced = false, selected = false, onSelect } = props;

  return (
    <Pressable className="target-card" aria-pressed={selected} data-replaced={replaced ? '' : undefined} onClick={onSelect}>
      <Box className="target-card__art">
        <Box className="target-card__picture" data-dimmed={newArt ? '' : undefined}>{gameArt}</Box>
        {newArt && <Box className="target-card__picture">{newArt}</Box>}
      </Box>
      <Text variant="label" className="target-card__name">{name}</Text>
      <Text variant="caption" tone="muted">{detail}</Text>
      <Status tone={replaced ? 'primary' : 'neutral'} variant="text" size="sm">{status}</Status>
    </Pressable>
  );
};

export { TargetCard };
