/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { Callout, Flex, SegmentedControl, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { FILL_MODES, MODE_KEYS } from '../PresetPicker.constants';
import { planSummary } from '../behavior/plan-summary';
import { NameTags } from './NameTags';
import { PresetFacts } from './PresetFacts';
import { PresetOptions } from './PresetOptions';
import type { PresetPreviewProps } from '../PresetPicker.type';

/** What the picked preset changes, shown before it is applied, with how the file is filled. */
const PresetPreview = ({ pick, row, plan }: PresetPreviewProps) => {
  const t = useT();
  const { mode, fresh, keep, setMode, setFresh, setKeep } = pick;
  const summary = useMemo(() => planSummary(plan), [plan]);
  const modes = useMemo(() => FILL_MODES.map((value) => ({ value, label: t(MODE_KEYS[value]) })), [t]);
  const placed = row.preset.target.kind !== 'loadout';

  return (
    <Stack gap="md" className="preset-picker__preview">
      <Flex gap="sm" align="center" justify="between" wrap>
        <Text variant="subtitle">{row.name}</Text>
        {placed && <SegmentedControl size="sm" value={mode} options={modes} onChange={setMode} />}
      </Flex>
      {placed && <Text variant="caption" tone="faint">{t('save-studio-presets:mode.help')}</Text>}
      <PresetFacts summary={summary} />
      {plan.change.writes.length === 0 && <Callout tone="info">{t('save-studio-presets:empty.nothing')}</Callout>}
      <NameTags title={t('save-studio-presets:list.items')} names={summary.items} tone="success" />
      <NameTags title={t('save-studio-presets:list.dungeons')} names={summary.dungeons} tone="success" />
      <NameTags title={t('save-studio-presets:list.story')} names={summary.story} tone="success" />
      {summary.refused.length > 0 && (
        <NameTags title={t('save-studio-presets:list.refused')} names={summary.refused.map(({ text }) => text)} tone="warning" />
      )}
      <PresetOptions fresh={fresh} keep={keep} onFresh={setFresh} onKeep={setKeep} />
    </Stack>
  );
};

export { PresetPreview };
