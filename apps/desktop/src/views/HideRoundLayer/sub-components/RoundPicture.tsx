/* @layer renderer-components @kind component */
import { useMemo, useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Pressable } from '@drizztdourden08/tessera/primitives';
import { HiderPicture } from '@app/compounds/HiderPicture';
import { ValueBox } from '@app/primitives/ValueBox';
import { useHideStore } from '@app/stores/hide-store';
import { LARGE_SHARE, PICTURE_SHARE, ROUND_BYTE } from '../HideRoundLayer.constants';
import type { RoundPictureProps } from '../HideRoundLayer.type';

const RoundPicture = ({ game, isHider, height }: RoundPictureProps) => {
  const t = useT();
  const piece = useHideStore((s) => s.piece);
  const [isLarge, setLarge] = useState(false);
  const values = useMemo(() => ({ blockSize: height * (isLarge ? LARGE_SHARE : PICTURE_SHARE) }), [height, isLarge]);
  const { round } = game;
  const label = isHider ? t('hide-and-seek:round.they-see') : t('hide-and-seek:round.picture-of', { name: round.hider });
  return (
    <ValueBox className="hide-round__picture" values={values}>
      <Pressable className="hide-round__press" aria-label={label} onClick={() => setLarge(!isLarge)}>
        <HiderPicture piece={piece?.round === (round.number & ROUND_BYTE) ? piece : null} label={label} />
      </Pressable>
    </ValueBox>
  );
};

export { RoundPicture };
