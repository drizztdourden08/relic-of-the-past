/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Text } from '@drizztdourden08/tessera/primitives';
import { usePathNews } from '../behavior/usePathNews';
import type { PathNewsProps } from '../PathRibbon.type';

const PathNewsLine = ({ showsScreens }: PathNewsProps) => {
  const t = useT();
  const { news, screens, place, trick, isFresh } = usePathNews();
  if (news === 'shown') {
    return showsScreens && screens > 0 ? <Text className="path-ribbon__news">{t('path:news.screens', { count: screens })}</Text> : null;
  }
  if (news === 'trick') {
    return trick && <Text className="path-ribbon__news" role="status">{`${t(`tricks:${trick}.name`)}: ${t(`tricks:${trick}.how`)}`}</Text>;
  }
  if (!isFresh || news === 'none' || news === 'looking') return null;
  if (news === 'small-key' || news === 'big-key') return <Text className="path-ribbon__news" role="status">{t(`path:news.${news}`, { place })}</Text>;
  return <Text className="path-ribbon__news" role="status">{t(`path:news.${news}`)}</Text>;
};

export { PathNewsLine };
