/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Text } from '@drizztdourden08/tessera/primitives';
import { usePictureSwipeStore } from '@app/stores/picture-swipe-store';
import { WORDS } from '../PictureSwipe.constants';

const SwipeWordLine = () => {
  const t = useT();
  const word = usePictureSwipeStore((state) => state.word);
  if (!word) return null;
  return <Text key={word.nth} as="p" role="status" className="game-layer__note picture-swipe__word">{t(WORDS[word.says])}</Text>;
};

export { SwipeWordLine };
