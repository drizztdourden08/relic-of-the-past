/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Text } from '@drizztdourden08/tessera/primitives';
import { usePathNews } from '../behavior/usePathNews';
import type { PathNewsProps } from '../PathRibbon.type';
import { PathFlyLine } from './PathFlyLine';
import { PathShutLine } from './PathShutLine';
import { PathTrickLine } from './PathTrickLine';

const PathNewsLine = ({ showsScreens, tellsHow }: PathNewsProps) => {
  const t = useT();
  const { news, tricks, screens, place, trick, landing, hiddenBy, step, stays } = usePathNews();
  if (news === 'trick') return <PathTrickLine trick={trick} />;
  if (news === 'fly') return <PathFlyLine landing={landing} />;
  if (news === 'shown') {
    return showsScreens && screens > 0 ? <Text className="game-layer__note path-ribbon__news">{t('path:news.screens', { count: screens })}</Text> : null;
  }
  if (!stays || news === 'none' || news === 'looking') return null;
  return <PathShutLine news={news} tricks={tricks} place={place} hiddenBy={hiddenBy} step={step} tellsHow={tellsHow} />;
};

export { PathNewsLine };
