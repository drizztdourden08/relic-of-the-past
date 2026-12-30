/* @layer renderer-app @kind component */
import { getGameState } from '@rotp/game-core';
import { swapPicture } from '@app/game/picture-swap';
import { usePictureSwipeStore } from '@app/stores/picture-swipe-store';
import { KeyedControlRow } from '../KeyedControlRow';
import type { ControlContext } from '../settings-controls.type';

const OriginalPictureRow = (props: ControlContext) => {
  const isOriginal = usePictureSwipeStore((state) => state.target === 'original');
  const disabled = props.disabled || getGameState().status !== 'running';
  return <KeyedControlRow settingKey="pictureSwipe" input={{ kind: 'toggle', value: isOriginal, onChange: swapPicture }} disabled={disabled} />;
};

export { OriginalPictureRow };
