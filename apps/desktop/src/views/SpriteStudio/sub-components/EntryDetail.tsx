/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { FactsPanel } from '@drizztdourden08/tessera/composites';
import { Button, Callout, Flex, Icon, List, ListItem, Stack, Status, Text } from '@drizztdourden08/tessera/primitives';
import { StudioSection } from '@app/studio';
import { entryInPack } from '../behavior/entry-in-pack';
import { mergedArt } from '../behavior/merged-art';
import { packShowing } from '../behavior/pack-showing';
import { placeNames } from '../behavior/place-names';
import type { StudioScreenProps } from '../behavior/studio-model.type';
import { ArtPicture } from './ArtPicture';
import { BuildingPictures } from './BuildingPictures';

const EntryDetail = ({ model }: StudioScreenProps) => {
  const t = useT();
  const { view, gameArt, buildingArt, actions } = model;
  const { entry, pack } = view;
  const places = useMemo(() => placeNames(entry?.screens ?? []), [entry]);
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
      <StudioSection title={t('views-sprite-studio:detail.goodToKnow')}>
        <Callout tone="info" variant="footnote">
          {t(target ? 'views-sprite-studio:detail.noteSprite' : 'views-sprite-studio:detail.noteDoorway')}
        </Callout>
      </StudioSection>
      <Stack gap="sm">
        {target && (
          <Button variant="primary" fullWidth icon={<Icon name="pencil" />} disabled={!pack || !game} onClick={view.openEditor}>
            {t('views-sprite-studio:detail.edit')}
          </Button>
        )}
        {!target && !replaced && (
          <Button variant="primary" fullWidth disabled={!pack} onClick={() => actions.addBuilding(entry.id)}>
            {t('views-sprite-studio:detail.useDoorway')}
          </Button>
        )}
        <Button variant="secondary" fullWidth icon={<Icon name="eye" />} disabled={!pack} onClick={() => pack && view.openPreview(packShowing(pack, entry))}>
          {t('views-sprite-studio:action.seeInGame')}
        </Button>
        <Button variant="danger" fullWidth icon={<Icon name="undo-2" />} disabled={!replaced} onClick={() => actions.backToGameArt(entry.id)}>
          {t('views-sprite-studio:action.backToGameArt')}
        </Button>
      </Stack>
    </Stack>
  );
};

export { EntryDetail };
