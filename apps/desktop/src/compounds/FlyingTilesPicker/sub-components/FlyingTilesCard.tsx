/* @layer renderer-components @kind component */
import { useCallback } from 'react';
import { Pressable, Text } from '@drizztdourden08/tessera/primitives';
import { FlyingTilePicture } from '@app/compounds/FlyingTilePicture';
import type { FlyingTilesCardProps } from '../FlyingTilesPicker.type';

const FlyingTilesCard = <T extends string>(props: FlyingTilesCardProps<T>) => {
  const { option, selected, disabled, onChange } = props;
  const { value, label, hint, cells } = option;
  const handleClick = useCallback(() => onChange(value), [onChange, value]);
  return (
    <Pressable
      className="flying-tiles-picker__cell"
      role="radio"
      aria-checked={selected}
      aria-label={hint === undefined ? label : `${label}, ${hint}`}
      tabIndex={selected ? 0 : -1}
      disabled={disabled}
      onClick={handleClick}
    >
      <FlyingTilePicture cells={cells} />
      <Text as="span" className="flying-tiles-picker__name">{label}</Text>
      {hint !== undefined && <Text as="span" variant="caption" tone="dim">{hint}</Text>}
    </Pressable>
  );
};

export { FlyingTilesCard };
