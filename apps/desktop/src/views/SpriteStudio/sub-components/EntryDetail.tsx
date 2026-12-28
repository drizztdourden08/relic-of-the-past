/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { FactsPanel } from '@drizztdourden08/tessera/composites';
import { Callout, Flex, List, ListItem, Stack, Status, Text } from '@drizztdourden08/tessera/primitives';
import { StudioSection } from '@app/studio';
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
  const poses = target?.poses.length ?? 0;
  const facts = target
    ? [[
      { label: t('views-sprite-studio:detail.pictures'), value: t('views-sprite-studio:detail.picturesOf', { changed: Object.keys(replacement?.cells ?? {}).length, total: target.cells.length }) },
      ...(poses > 0 ? [{ label: t('views-sprite-studio:detail.poses'), value: String(poses) }] : []),
      { label: t('views-sprite-studio:detail.colors'), value: t('views-sprite-studio:detail.palettes', { count: Object.keys(replacement?.palettes ?? {}).length }) },
      { label: t('views-sprite-studio:detail.size'), value: t('views-sprite-studio:detail.sameSize') },
    ]]
    : [[{ label: t('views-sprite-studio:detail.kind'), value: t('views-sprite-studio:detail.doorwayChoice') }]];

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
        <FactsPanel groups={facts} layout="rows" />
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
