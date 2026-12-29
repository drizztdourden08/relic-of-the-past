/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Text } from '@drizztdourden08/tessera/primitives';
import { StudioSection } from '@app/studio';
import { sameTiles } from '../behavior/same-tiles';
import type { SameTilesProps } from './SameTiles.type';

const SameTiles = ({ entry, entries }: SameTilesProps) => {
  const t = useT();
  const names = useMemo(() => sameTiles(entry, entries), [entries, entry]);
  if (names.length === 0) return null;

  return (
    <StudioSection title={t('views-sprite-studio:detail.sameTiles')}>
      <Text variant="body">{names.join(', ')}</Text>
      <Text variant="caption" tone="muted">{t('views-sprite-studio:detail.sameTilesNote')}</Text>
    </StudioSection>
  );
};

export { SameTiles };
