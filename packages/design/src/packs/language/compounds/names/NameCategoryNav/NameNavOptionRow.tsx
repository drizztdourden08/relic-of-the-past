/* @layer renderer-components @kind component */
import { useCallback } from 'react';
import { Button, Text } from '@drizztdourden08/tessera/primitives';
import type { NameNavOptionProps } from './NameCategoryNav.type';

const NameNavOptionRow = (props: NameNavOptionProps) => {
  const { option, active, onPick } = props;
  const handleClick = useCallback(() => onPick(option.id), [onPick, option.id]);
  return (
    <Button
      className="name-category-nav__option"
      variant={active ? 'secondary' : 'quiet'}
      size="sm"
      aria-pressed={active}
      onClick={handleClick}
    >
      <Text as="span">{option.label}</Text>
      <Text as="span" variant="caption" tone="faint" mono>{option.count}</Text>
    </Button>
  );
};

export { NameNavOptionRow };
