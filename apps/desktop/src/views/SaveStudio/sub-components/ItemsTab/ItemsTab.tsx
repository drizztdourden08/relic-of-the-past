/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { Box } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { fieldById } from '@rotp/game-core';
import type { SaveWarning } from '@rotp/game-core';
import { StudioSection } from '@app/studio';
import type { StudioTabProps } from '../../behavior/studio-tab.type';
import { ownsItemField } from './behavior/owns-item-field';
import { BottleFields } from './sub-components/BottleFields';
import { BulkBar } from './sub-components/BulkBar';
import { CounterFields } from './sub-components/CounterFields';
import { DraftInventory } from './sub-components/DraftInventory';
import { RangeCallouts } from './sub-components/RangeCallouts';
import './ItemsTab.css';

const isOwn = ({ fieldId }: SaveWarning): boolean => {
  const field = fieldId === null ? null : fieldById(fieldId);
  return field !== null && ownsItemField(field);
};

/** The Items tab of a save file: the pause menu as an editor over the draft, with the counters and the bottles beside it. */
const ItemsTab = ({ block, readOnly, warnings, change, spritesBase, focus }: StudioTabProps) => {
  const t = useT();
  const own = useMemo(() => warnings.filter(isOwn), [warnings]);
  const edit = { block, readOnly, change };

  return (
    <Box className="save-studio__items">
      <BulkBar {...edit} />
      <RangeCallouts warnings={own} readOnly={readOnly} change={change} />
      <Box className="save-studio__items-body">
        <Box className="save-studio__items-grid">
          <DraftInventory {...edit} warnings={own} spritesBase={spritesBase} focus={focus} />
        </Box>
        <Box className="save-studio__items-fields">
          <StudioSection title={t('save-studio-items:section.counters')}>
            <CounterFields {...edit} />
          </StudioSection>
          <StudioSection title={t('views-cheats:title.bottles')}>
            <BottleFields {...edit} />
          </StudioSection>
        </Box>
      </Box>
    </Box>
  );
};

export { ItemsTab };
