/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { FactsPanel } from '@drizztdourden08/tessera/composites';
import { Callout, Flex, List, ListItem, Stack, Status, Text } from '@drizztdourden08/tessera/primitives';
import { StudioSection } from '@app/studio';
import { entryFacts } from '../behavior/entry-facts';
import { entryInPack } from '../behavior/entry-in-pack';
import { mergedArt } from '../behavior/merged-art';
import type { StudioScreenProps } from '../behavior/studio-model.type';
import { useEntryPlaces } from '../behavior/useEntryPlaces';
import type { StudioEntry } from '../SpriteStudio.type';
import { ArtPicture } from './ArtPicture';
import { BuildingPictures } from './BuildingPictures';
import { EntryActions } from './EntryActions';
import { EntryFamily } from './EntryFamily';
import { SameTiles } from './SameTiles';

const noteOf = ({ target, kind }: StudioEntry) => {
  if (!target) return 'noteDoorway' as const;
  return kind === 'item' ? ('noteItem' as const) : ('noteSprite' as const);
};

const EntryDetail = ({ model }: StudioScreenProps) => {
  const t = useT();
  const { view, gameArt, buildingArt } = model;
  const { entry, pack } = view;
  const places = useEntryPlaces(entry);
  if (!entry) return null;
  const { target } = entry;
  const replaced = entryInPack(entry, pack);
  const replacement = pack?.replacements.find((candidate) => candidate.target === entry.id);
  const game = gameArt[entry.id];

  return (
    <Stack gap="lg" className="sprite-studio__detail">
      <Flex justify="between" align="center" gap="sm">
        <Text variant="title">{entry.name}</Text>
        <Status tone={replaced ? 'primary' : 'neutral'} variant="pill" size="sm">
          {t(replaced ? 'views-sprite-studio:entry.inPack' : 'views-sprite-studio:entry.gameArt')}
        </Status>
      </Flex>
      {target && (
        <Flex justify="center" className="sprite-studio__detail-art">
          <ArtPicture target={target} art={game && mergedArt(game, replacement)} box={192} label={entry.name} />
        </Flex>
      )}
      {!target && <BuildingPictures name={entry.name} art={buildingArt[entry.id]} />}
      <StudioSection title={t('views-sprite-studio:detail.whatIsReplaced')}>
        <FactsPanel groups={entryFacts(t, entry, replacement)} layout="rows" />
      </StudioSection>
      <StudioSection title={t('views-sprite-studio:detail.where')}>
        <List>{places.map((place) => <ListItem key={place}>{place}</ListItem>)}</List>
      </StudioSection>
      <EntryFamily entry={entry} entries={model.entries} onSelect={view.selectEntry} />
      <SameTiles entry={entry} entries={model.entries} />
      <StudioSection title={t('views-sprite-studio:detail.goodToKnow')}>
        <Callout tone="info" variant="footnote">
          {t(`views-sprite-studio:detail.${noteOf(entry)}`)}
        </Callout>
      </StudioSection>
      <EntryActions model={model} entry={entry} />
    </Stack>
  );
};

export { EntryDetail };
