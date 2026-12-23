/* @layer renderer-components @kind component */
import { Stack, Text } from '@drizztdourden08/tessera/primitives';
import { ListItemList, ListItemRow } from '@drizztdourden08/tessera/composites';
import { HUD_PART_LABELS } from '../hud-part-labels.constants';
import { ROW_SHAPE } from './HudPackViewer.constants';
import type { HudPackViewerProps } from './HudPackViewer.type';

const HudPackViewer = ({ manifest }: HudPackViewerProps) => {
  const { parts, glyphSets, gameSprites, basedOn } = manifest;

  return (
    <Stack gap="md">
      {basedOn && (
        <Text variant="caption" tone="muted">
          {basedOn.author === '' ? `Based on ${basedOn.name}` : `Based on ${basedOn.name} by ${basedOn.author}`}
        </Text>
      )}
      <ListItemList heading="Screens in this HUD" count={parts.length} shape={ROW_SHAPE}>
        {parts.map((part) => <ListItemRow key={part} name={HUD_PART_LABELS[part]} />)}
      </ListItemList>
      {glyphSets.length > 0 && (
        <ListItemList heading="Button pictures" count={glyphSets.length} shape={ROW_SHAPE}>
          {glyphSets.map(({ id, name, pictures }) => (
            <ListItemRow key={id} name={name} meta={`Pictures: ${Object.keys(pictures).length}`} />
          ))}
        </ListItemList>
      )}
      <Text variant="caption" tone="muted">
        {`Pictures read from the player's own game: ${gameSprites.length}. The pack names them and does not hold them.`}
      </Text>
    </Stack>
  );
};

export { HudPackViewer };
