/* @layer renderer-components @kind component */
import { Stack, Text } from '@drizztdourden08/tessera/primitives';
import { ListItemList, ListItemRow } from '@drizztdourden08/tessera/composites';
import { ROW_SHAPE } from './HudPackViewer.constants';
import type { HudPackViewerProps } from './HudPackViewer.type';

const HudPackViewer = ({ manifest, words }: HudPackViewerProps) => {
  const { parts, glyphSets, gameSprites, basedOn } = manifest;

  return (
    <Stack gap="md">
      {basedOn && <Text variant="caption" tone="muted">{words.basedOn(basedOn.name, basedOn.author || null)}</Text>}
      <ListItemList heading={words.screens} count={parts.length} shape={ROW_SHAPE}>
        {parts.map((part) => <ListItemRow key={part} name={words.parts[part]} />)}
      </ListItemList>
      {glyphSets.length > 0 && (
        <ListItemList heading={words.buttonPictures} count={glyphSets.length} shape={ROW_SHAPE}>
          {glyphSets.map(({ id, name, pictures }) => (
            <ListItemRow key={id} name={name} meta={words.pictureCount(Object.keys(pictures).length)} />
          ))}
        </ListItemList>
      )}
      <Text variant="caption" tone="muted">{words.gameSprites(gameSprites.length)}</Text>
    </Stack>
  );
};

export { HudPackViewer };
