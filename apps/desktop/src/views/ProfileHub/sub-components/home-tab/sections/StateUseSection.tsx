/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { FactsPanel } from '@drizztdourden08/tessera/composites';
import type { FactsPanelGroup } from '@drizztdourden08/tessera/composites';
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import type { HomeTabColumnsProps } from '../home-tab.type';

const StateUseSection = ({ saves }: HomeTabColumnsProps) => {
  const t = useT();
  const { stateCounts } = saves;
  const groups = useMemo<FactsPanelGroup[]>(() => [[
    { label: t('profiles:home.states.saved'), value: String(stateCounts.saves) },
    { label: t('profiles:home.states.loaded'), value: String(stateCounts.loads) },
  ]], [stateCounts, t]);

  return (
    <Box as="section" className="home-tab__section">
      <Text as="h3" className="home-tab__section-title">{t('profiles:home.states.title')}</Text>
      <FactsPanel groups={groups} layout="rows" framed label={t('profiles:home.states.title')} />
    </Box>
  );
};

export { StateUseSection };
