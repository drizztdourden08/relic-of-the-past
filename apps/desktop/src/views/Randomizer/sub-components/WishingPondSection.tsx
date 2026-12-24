/* @layer renderer-components @kind component */
import { useCallback, useMemo, useState } from 'react';
import { useT, useText } from '@drizztdourden08/brock-react';
import { Box, Tabs, Text, Toggle } from '@drizztdourden08/tessera/primitives';
import { ErrorBoundary, ValueTag, OptionGroup } from '@drizztdourden08/tessera/composites';
import { POND_INSTANCES, pondCeilingsOf } from '@rotp/randomizer';
import { PondInstanceRow } from './PondInstanceRow';
import { firstPond } from '../behavior/first-pond';
import type { PondId, PondSetting } from '@rotp/randomizer';
import { NO_FROZEN, NO_NOTES, NOTICE, POND_TABS, SHARE_LABEL } from './WishingPondSection.constants';
import type { WishingPondSectionProps } from './WishingPondSection.type';
import './WishingPondSection.css';

const WishingPondSection = (props: WishingPondSectionProps) => {
  const {
    profiles, capacity, share = false, demands, notes = NO_NOTES, readOnly = false,
    frozen = NO_FROZEN, onChange, onShareChange,
  } = props;
  const t = useT();
  const text = useText();
  const [tab, setTab] = useState<PondId>(() => firstPond().id);
  const ceilings = useMemo(() => pondCeilingsOf(capacity), [capacity]);
  const pond = POND_INSTANCES.find((entry) => entry.id === tab) ?? firstPond();
  const pondId = pond.id;
  const tabs = useMemo(() => POND_TABS.map(({ id, label }) => ({ id, label: text(label) })), [text]);
  const sources = useMemo(() => (share ? [] : tabs.filter((entry) => entry.id !== pondId)), [share, tabs, pondId]);
  const handleShareChange = useCallback((next: boolean) => onShareChange?.(next), [onShareChange]);
  const handleTabChange = useCallback((id: string) => setTab(id as PondId), []);
  const changePond = useCallback((next: PondSetting) => onChange?.(pondId, next), [onChange, pondId]);
  const importPond = useCallback(
    (source: string) => onChange?.(pondId, profiles[source as PondId]),
    [onChange, pondId, profiles],
  );

  return (
    <ErrorBoundary label={text(NOTICE)} resetKey={profiles}>
      <OptionGroup title={t('views-randomizer:ponds.title')} tone="live">
        <Box className="pond-section__head">
          {readOnly ? <ValueTag label={text(SHARE_LABEL)} value={share} /> : (
            <Toggle
              checked={share}
              disabled={onShareChange === undefined}
              label={text(SHARE_LABEL)}
              onChange={handleShareChange}
            />
          )}
          <Tabs tabs={tabs} activeTab={pondId} onTabChange={handleTabChange} />
        </Box>
        <PondInstanceRow
          key={pondId}
          pond={pond}
          setting={profiles[pondId]}
          ceilings={ceilings}
          demands={demands}
          sources={sources}
          readOnly={readOnly || frozen.includes(pondId)}
          readout={readOnly}
          onChange={onChange === undefined ? undefined : changePond}
          onImport={onChange === undefined ? undefined : importPond}
        />
        {notes.map((note) => (
          <Text key={note} className="pond-row__note">{note}</Text>
        ))}
      </OptionGroup>
    </ErrorBoundary>
  );
};

export { WishingPondSection };
