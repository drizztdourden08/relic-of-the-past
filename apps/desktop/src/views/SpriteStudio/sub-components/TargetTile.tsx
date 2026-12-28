/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { PixelThumbnail } from '@drizztdourden08/tessera/primitives';
import { TargetCard } from '@app/compounds/TargetCard';
import { entryInPack } from '../behavior/entry-in-pack';
import { mergedArt } from '../behavior/merged-art';
import { pictureCount } from '../behavior/picture-count';
import { placeNames } from '../behavior/place-names';
import { ArtPicture } from './ArtPicture';
import type { TargetTileProps } from './TargetTile.type';

const TargetTile = ({ entry, pack, game, building, selected, onSelect }: TargetTileProps) => {
  const t = useT();
  const { target, name } = entry;
  const replaced = entryInPack(entry, pack);
  const replacement = pack?.replacements.find((candidate) => candidate.target === entry.id);
  const places = useMemo(() => placeNames(entry.screens).length, [entry.screens]);
  const art = useMemo(() => (game && replacement ? mergedArt(game, replacement) : undefined), [game, replacement]);
  const labels = { game: t('views-sprite-studio:art.game', { name }), new: t('views-sprite-studio:art.new', { name }) };
  const detail = target
    ? t(pictureCount(target).tiles ? 'views-sprite-studio:entry.tiles' : 'views-sprite-studio:entry.pictures', { count: pictureCount(target).count, places })
    : t('views-sprite-studio:entry.doorway', { places });
  const spriteArt = target && art ? <ArtPicture target={target} art={art} label={labels.new} /> : undefined;
  const roomArt = replaced && building ? <PixelThumbnail image={building.patched} box={64} fit="contain" label={labels.new} /> : undefined;

  return (
    <TargetCard
      name={name}
      detail={detail}
      status={t(replaced ? 'views-sprite-studio:entry.inPack' : 'views-sprite-studio:entry.gameArt')}
      gameArt={target
        ? <ArtPicture target={target} art={game} label={labels.game} />
        : <PixelThumbnail image={building?.game ?? null} box={64} fit="contain" label={labels.game} />}
      newArt={spriteArt ?? roomArt}
      replaced={replaced}
      selected={selected}
      onSelect={() => onSelect(entry.id)}
    />
  );
};

export { TargetTile };
