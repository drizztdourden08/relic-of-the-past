/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Text } from '@drizztdourden08/tessera/primitives';
import { LANDING_NAMES } from '../PathRibbon.constants';
import type { PathFlyProps } from '../PathRibbon.type';

const PathFlyLine = ({ landing }: PathFlyProps) => {
  const t = useT();
  const name = LANDING_NAMES[landing ?? -1];
  return name && <Text className="game-layer__note path-ribbon__news" role="status">{t('path:news.fly', { place: t(name) })}</Text>;
};

export { PathFlyLine };
