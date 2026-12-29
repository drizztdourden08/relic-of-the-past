/* @layer renderer-components @kind component */
import { useMemo, useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Pressable } from '@drizztdourden08/tessera/primitives';
import { HiderPicture } from '@app/compounds/HiderPicture';
import { ValueBox } from '@app/primitives/ValueBox';
import { hidePieces } from '@app/stores/hide-piece-feed';
import { LARGE_SHARE, PICTURE_SHARE } from '../HideRoundLayer.constants';
import type { RoundPictureProps } from '../HideRoundLayer.type';

const RoundPicture = ({ game, isHider, height }: RoundPictureProps) => {
  const t = useT();
  const [isLarge, setLarge] = useState(false);
  const values = useMemo(() => ({ blockSize: height * (isLarge ? LARGE_SHARE : PICTURE_SHARE) }), [height, isLarge]);
  const { round } = game;
  const label = isHider ? t('hide-and-seek:round.they-see') : t('hide-and-seek:round.picture-of', { name: round.hider });
  return (
    <ValueBox className="hide-round__picture" values={values}>
      <Pressable className="hide-round__press" aria-label={label} onClick={() => setLarge(!isLarge)}>
        <HiderPicture feed={hidePieces} label={label} />
      </Pressable>
    </ValueBox>
  );
};

export { RoundPicture };
