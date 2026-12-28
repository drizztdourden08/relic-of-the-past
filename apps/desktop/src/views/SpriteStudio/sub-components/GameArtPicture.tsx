/* @layer renderer-components @kind component */
import { PixelThumbnail } from '@drizztdourden08/tessera/primitives';
import { ArtPicture } from './ArtPicture';
import type { GameArtPictureProps } from './GameArtPicture.type';

const GameArtPicture = ({ entry, game, building, label }: GameArtPictureProps) => (entry.target
  ? <ArtPicture target={entry.target} art={game} label={label} />
  : <PixelThumbnail image={building?.game ?? null} box={64} fit="contain" label={label} />);

export { GameArtPicture };
