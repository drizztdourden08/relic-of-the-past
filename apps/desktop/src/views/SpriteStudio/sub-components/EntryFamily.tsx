/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Button, Flex } from '@drizztdourden08/tessera/primitives';
import { StudioSection } from '@app/studio';
import { partsOfEntry } from '../behavior/parts-of-entry';
import type { StudioEntry } from '../SpriteStudio.type';
import type { EntryFamilyProps } from './EntryFamily.type';

const EntryFamily = ({ entry, entries, onSelect }: EntryFamilyProps) => {
  const t = useT();
  const { owners, parts } = useMemo(() => partsOfEntry(entry, entries), [entries, entry]);

  const links = (title: string, members: readonly StudioEntry[]) => members.length > 0 && (
    <StudioSection title={title}>
      <Flex gap="xs" wrap>
        {members.map(({ id, name }) => (
          <Button key={id} size="sm" variant="secondary" onClick={() => onSelect(id)}>{name}</Button>
        ))}
      </Flex>
    </StudioSection>
  );

  return (
    <>
      {links(t('views-sprite-studio:detail.parts'), parts)}
      {links(t('views-sprite-studio:detail.partOf'), owners)}
    </>
  );
};

export { EntryFamily };
