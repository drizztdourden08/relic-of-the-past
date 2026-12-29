/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Box } from '@drizztdourden08/tessera/primitives';
import { useHideStore } from '@app/stores/hide-store';
import { usePlayLobbyStore } from '@app/stores/play-lobby-store';
import { hiderLines } from './behavior/hider-lines';
import { lostLines } from './behavior/lost-lines';
import { playedRound } from './behavior/played-round';
import { seekerLines } from './behavior/seeker-lines';
import type { HideRoundLayerProps } from './HideRoundLayer.type';
import { HiddenButton } from './sub-components/HiddenButton';
import { RoundLines } from './sub-components/RoundLines';
import { RoundPicture } from './sub-components/RoundPicture';
import './HideRoundLayer.css';

const HideRoundLayer = ({ height }: HideRoundLayerProps) => {
  const t = useT();
  const store = useHideStore();
  const isLost = usePlayLobbyStore(({ status }) => status === 'reconnecting');
  const played = playedRound(store);
  if (played === null) return null;
  const { me, game, isHider } = played;
  const isHiding = game.round.kind === 'hiding';
  const linesOf = isHider ? hiderLines : seekerLines;

  return (
    <Box className="hide-round" data-part={isHider ? 'hider' : 'seeker'}>
      <RoundLines lines={[...linesOf({ store, game, me, t }), ...lostLines(isLost, t)]} height={height} />
      {!isHiding && game.rules.picture.kind !== 'words' && <RoundPicture game={game} isHider={isHider} height={height} />}
      {isHiding && <HiddenButton />}
    </Box>
  );
};

export { HideRoundLayer };
