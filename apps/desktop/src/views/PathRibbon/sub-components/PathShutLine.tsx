/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Text } from '@drizztdourden08/tessera/primitives';
import type { PathShutProps } from '../PathRibbon.type';

const PathShutLine = ({ news, place }: PathShutProps) => {
  const t = useT();
  const text = news === 'small-key' || news === 'big-key' ? t(`path:news.${news}`, { place }) : t(`path:news.${news}`);
  return <Text className="path-ribbon__news" role="status">{text}</Text>;
};

export { PathShutLine };
