/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Text } from '@drizztdourden08/tessera/primitives';
import type { PathTrickProps } from '../PathRibbon.type';

const PathTrickLine = ({ trick }: PathTrickProps) => {
  const t = useT();
  return trick && <Text className="path-ribbon__news" role="status">{`${t(`tricks:${trick}.name`)}: ${t(`tricks:${trick}.how`)}`}</Text>;
};

export { PathTrickLine };
