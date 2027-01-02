/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Text } from '@drizztdourden08/tessera/primitives';
import { shutText } from '../behavior/shut-text';
import type { PathShutProps } from '../PathRibbon.type';

const PathShutLine = (shut: PathShutProps) => {
  const t = useT();
  return <Text className="game-layer__note path-ribbon__news" role="status">{shutText(t, shut)}</Text>;
};

export { PathShutLine };
