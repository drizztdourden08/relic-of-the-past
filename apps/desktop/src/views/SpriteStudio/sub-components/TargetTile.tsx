/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { PixelThumbnail } from '@drizztdourden08/tessera/primitives';
import { TargetCard } from '@app/compounds/TargetCard';
import { entryInPack } from '../behavior/entry-in-pack';
import { mergedArt } from '../behavior/merged-art';
import { tileDetail } from '../behavior/tile-detail';
import { useEntryPlaces } from '../behavior/useEntryPlaces';
import { ArtPicture } from './ArtPicture';
import { GameArtPicture } from './GameArtPicture';
import type { TargetTileProps } from './TargetTile.type';

const TargetTile = ({ entry, pack, game, building, selected, onSelect }: TargetTileProps) => {
  const t = useT();
  const { target, name } = entry;
  const replaced = entryInPack(entry, pack);
  const replacement = pack?.replacements.find((candidate) => candidate.target === entry.id);
  const places = useEntryPlaces(entry).length;
  const art = useMemo(() => (game && replacement ? mergedArt(game, replacement) : undefined), [game, replacement]);
  const newLabel = t('views-sprite-studio:art.new', { name });
  const spriteArt = target && art ? <ArtPicture target={target} art={art} label={newLabel} /> : undefined;
  const roomArt = replaced && building ? <PixelThumbnail image={building.patched} box={64} fit="contain" label={newLabel} /> : undefined;

  return (
    <TargetCard
      name={name}
      detail={tileDetail(t, entry, places)}
      status={t(replaced ? 'views-sprite-studio:entry.inPack' : 'views-sprite-studio:entry.gameArt')}
      gameArt={<GameArtPicture entry={entry} game={game} building={building} label={t('views-sprite-studio:art.game', { name })} />}
      newArt={spriteArt ?? roomArt}
      replaced={replaced}
      selected={selected}
      onSelect={() => onSelect(entry.id)}
    />
  );
};

export { TargetTile };
