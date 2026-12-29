/* @layer renderer-components @kind component */
import { useMemo, useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Box, Button, Pressable } from '@drizztdourden08/tessera/primitives';
import { HiderPicture } from '@app/compounds/HiderPicture';
import { hideAndSeek } from '@app/game/hide-and-seek';
import { useHideStore } from '@app/stores/hide-store';
import { hiderLines } from './behavior/hider-lines';
import { seekerLines } from './behavior/seeker-lines';
import { LARGE_SHARE, PICTURE_SHARE } from './HideRound.constants';
import type { HideRoundLayerProps } from './HideRound.type';
import { RoundLines } from './sub-components/RoundLines';
import './HideRound.css';

const HideRoundLayer = ({ height }: HideRoundLayerProps) => {
  const t = useT();
  const store = useHideStore();
  const [isLarge, setLarge] = useState(false);
  const { me, game, isIn, isLoading, piece } = store;
  const style = useMemo(() => ({ '--hide-picture-h': `${height * (isLarge ? LARGE_SHARE : PICTURE_SHARE)}px` }), [height, isLarge]);
  const kind = game?.round.kind;
  if (me === null || game === null || !isIn || isLoading || (kind !== 'hiding' && kind !== 'seeking')) return null;
  const isHider = game.round.hider === me;
  if (!isHider && kind === 'hiding') return null;

  const request = { store, game, me, t };
  const hasPicture = kind === 'seeking' && game.rules.picture.kind !== 'words';
  const label = t(isHider ? 'hide-and-seek:round.they-see' : 'hide-and-seek:round.picture-of', { name: game.round.hider });
  return (
    <Box className="hide-round" style={style} data-part={isHider ? 'hider' : 'seeker'}>
      <RoundLines lines={isHider ? hiderLines(request) : seekerLines(request)} height={height} />
      {hasPicture && (
        <Pressable className="hide-round__picture" aria-label={label} onClick={() => setLarge(!isLarge)}>
          <HiderPicture piece={piece?.round === (game.round.number & 0xff) ? piece : null} label={label} />
        </Pressable>
      )}
      {isHider && kind === 'hiding' && (
        <Button className="hide-round__done" variant="primary" size="sm" onClick={() => hideAndSeek.ask('hidden')}>{t('hide-and-seek:tool.hidden')}</Button>
      )}
    </Box>
  );
};

export { HideRoundLayer };
