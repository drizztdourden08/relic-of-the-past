/* @layer renderer-components @kind component */
import { Box, SearchInput, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { NameNavOptionRow } from './NameNavOptionRow';
import { NameNavToggleRow } from './NameNavToggleRow';
import type { NameCategoryNavProps } from './NameCategoryNav.type';
import './NameCategoryNav.css';

const NameCategoryNav = (props: NameCategoryNavProps) => {
  const { query, options, active, toggles, words, onQueryChange, onPick, onToggle } = props;
  return (
    <Stack className="name-category-nav" gap="sm">
      <SearchInput value={query} onChange={onQueryChange} placeholder={words.search} aria-label={words.search} />
      <Text as="span" variant="overline" tone="muted">{words.categories}</Text>
      <Box className="name-category-nav__options">
        {options.map((option) => (
          <NameNavOptionRow key={option.id} option={option} active={option.id === active} onPick={onPick} />
        ))}
      </Box>
      <Text as="span" variant="overline" tone="muted">{words.show}</Text>
      <Stack gap="2xs">
        {toggles.map((toggle) => <NameNavToggleRow key={toggle.id} toggle={toggle} onToggle={onToggle} />)}
      </Stack>
    </Stack>
  );
};

export { NameCategoryNav };
