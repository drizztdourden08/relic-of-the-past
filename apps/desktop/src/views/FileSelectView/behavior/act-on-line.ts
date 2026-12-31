/* @layer renderer-hud @kind logic */
import type { FilesPointerInput } from '../FileSelectView.type';
import { pointAt } from './point-at';

const actOnLine = ({ effectAt, onNameKey }: FilesPointerInput, id: string | null, presses: boolean): void => {
  const effect = id === null ? null : effectAt(id);
  if (effect) pointAt(effect, presses, onNameKey);
};

export { actOnLine };
