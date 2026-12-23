/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { Box, Stack } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { fieldById, readField } from '@rotp/game-core';
import type { SaveWarning } from '@rotp/game-core';
import { StudioSection } from '@app/studio';
import type { StudioTabProps } from '../../behavior/studio-tab.type';
import { DEATH_FIELDS } from './behavior/death-fields';
import { ownsWorldField } from './behavior/owns-world-field';
import { FollowerNotice } from './sub-components/FollowerNotice';
import { WorldCallouts } from './sub-components/WorldCallouts';
import { WorldChoice } from './sub-components/WorldChoice';
import { WorldCount } from './sub-components/WorldCount';
import {
  DARK_WORLD_ID, FINAL_DEATHS_ID, FOLLOWER_ID, MAP_ICONS_ID, NOT_FINISHED, SAVES_AND_DEATHS_ID, START_POINT_ID,
} from './WorldTab.constants';
import './WorldTab.css';

const isOwn = ({ fieldId }: SaveWarning): boolean => {
  const field = fieldId === null ? null : fieldById(fieldId);
  return field !== null && ownsWorldField(field);
};

const isNotFinished = (block: Uint8Array): boolean => {
  const field = fieldById(FINAL_DEATHS_ID);
  return field !== null && readField(block, field) === NOT_FINISHED;
};

/** The World tab of a save file: who follows Link, where he starts, what the map marks, and the death counters. */
const WorldTab = ({ block, readOnly, warnings, change, onGoTo, tabOf }: StudioTabProps) => {
  const t = useT();
  const own = useMemo(() => warnings.filter(isOwn), [warnings]);
  const edit = { block, readOnly, change };

  return (
    <Box className="save-studio__world">
      <WorldCallouts warnings={own} readOnly={readOnly} change={change} />
      <Box className="save-studio__world-body">
        <Box className="save-studio__world-column">
          <StudioSection title={t('save-studio-world:section.place')}>
            <Stack gap="sm">
              <WorldChoice {...edit} fieldId={FOLLOWER_ID} />
              <FollowerNotice block={block} onGoTo={onGoTo} tabOf={tabOf} />
              <WorldChoice {...edit} fieldId={DARK_WORLD_ID} />
              <WorldChoice {...edit} fieldId={START_POINT_ID} />
              <WorldChoice {...edit} fieldId={MAP_ICONS_ID} />
            </Stack>
          </StudioSection>
          <StudioSection title={t('save-studio-world:section.counters')}>
            <Stack gap="sm">
              <WorldCount {...edit} fieldId={SAVES_AND_DEATHS_ID} />
              <WorldCount {...edit} fieldId={FINAL_DEATHS_ID} hint={isNotFinished(block) ? t('save-studio-world:counter.not-finished') : undefined} />
            </Stack>
          </StudioSection>
        </Box>
        <Box className="save-studio__world-column">
          <StudioSection title={t('save-studio-world:section.deaths')}>
            <Box className="save-studio__world-deaths">
              {DEATH_FIELDS.map(({ id }) => <WorldCount key={id} {...edit} fieldId={id} />)}
            </Box>
          </StudioSection>
        </Box>
      </Box>
    </Box>
  );
};

export { WorldTab };
