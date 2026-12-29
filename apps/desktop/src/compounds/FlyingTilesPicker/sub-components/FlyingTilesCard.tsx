/* @layer renderer-components @kind component */
import { useCallback } from 'react';
import { Pressable, Text } from '@drizztdourden08/tessera/primitives';
import { FlyingTilePicture } from '@app/compounds/FlyingTilePicture';
import { LevelMarks } from './LevelMarks';
import type { FlyingTilesCardProps } from '../FlyingTilesPicker.type';

const FlyingTilesCard = <T extends string>(props: FlyingTilesCardProps<T>) => {
  const { card, chosen, several, tabbable, disabled, onPick } = props;
  const { value, label, level, marks, rows } = card;
  const handleClick = useCallback(() => onPick(value), [onPick, value]);
  return (
    <Pressable
      className="flying-tiles-picker__card"
      role={several ? 'checkbox' : 'radio'}
      aria-checked={chosen}
      aria-label={`${label}, ${level}`}
      title={level}
      tabIndex={tabbable ? 0 : -1}
      disabled={disabled}
      data-card={value}
      onClick={handleClick}
    >
      <FlyingTilePicture rows={rows} />
      <Text as="span" className="flying-tiles-picker__name">{label}</Text>
      <LevelMarks marks={marks} />
    </Pressable>
  );
};

export { FlyingTilesCard };
