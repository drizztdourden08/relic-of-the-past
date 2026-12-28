/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Icon } from '@drizztdourden08/tessera/primitives';
import { TargetCard } from '@app/compounds/TargetCard';
import { entryInPack } from '../behavior/entry-in-pack';
import { mergedArt } from '../behavior/merged-art';
import { pictureCount } from '../behavior/picture-count';
import { placeNames } from '../behavior/place-names';
import { ArtPicture } from './ArtPicture';
import type { TargetTileProps } from './TargetTile.type';

const TargetTile = ({ entry, pack, game, selected, onSelect }: TargetTileProps) => {
  const t = useT();
  const { target, name } = entry;
  const replaced = entryInPack(entry, pack);
  const replacement = pack?.replacements.find((candidate) => candidate.target === entry.id);
  const places = useMemo(() => placeNames(entry.screens).length, [entry.screens]);
  const art = useMemo(() => (game && replacement ? mergedArt(game, replacement) : undefined), [game, replacement]);
  const detail = target
    ? t(pictureCount(target).tiles ? 'views-sprite-studio:entry.tiles' : 'views-sprite-studio:entry.pictures', { count: pictureCount(target).count, places })
    : t('views-sprite-studio:entry.doorway', { places });

  return (
    <TargetCard
      name={name}
      detail={detail}
      status={t(replaced ? 'views-sprite-studio:entry.inPack' : 'views-sprite-studio:entry.gameArt')}
      gameArt={target ? <ArtPicture target={target} art={game} label={t('views-sprite-studio:art.game', { name })} /> : <Icon name="image" />}
      newArt={target && art ? <ArtPicture target={target} art={art} label={t('views-sprite-studio:art.new', { name })} /> : undefined}
      replaced={replaced}
      selected={selected}
      onSelect={() => onSelect(entry.id)}
    />
  );
};

export { TargetTile };
