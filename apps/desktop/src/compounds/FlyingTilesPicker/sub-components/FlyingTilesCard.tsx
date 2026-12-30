/* @layer renderer-components @kind component */
import { useCallback } from 'react';
import { CardButton } from '@app/compounds/CardButton';
import { FlyingTilePicture } from '@app/compounds/FlyingTilePicture';
import { LevelMarks } from './LevelMarks';
import type { FlyingTilesCardProps } from '../FlyingTilesPicker.type';

const FlyingTilesCard = <T extends string>(props: FlyingTilesCardProps<T>) => {
  const { card, chosen, several, tabbable, disabled, onPick } = props;
  const { value, label, level, marks, rows } = card;
  const handleClick = useCallback(() => onPick(value), [onPick, value]);
  return (
    <CardButton
      name={label}
      picture={<FlyingTilePicture rows={rows} />}
      role={several ? 'checkbox' : 'radio'}
      aria-checked={chosen}
      aria-label={`${label}, ${level}`}
      title={level}
      tabIndex={tabbable ? 0 : -1}
      disabled={disabled}
      data-card={value}
      onClick={handleClick}
    >
      <LevelMarks marks={marks} />
    </CardButton>
  );
};

export { FlyingTilesCard };
