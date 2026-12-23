/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { Box, Button, Callout, Flex, Status, Text } from '@drizztdourden08/tessera/primitives';
import { FactsPanel } from '@drizztdourden08/tessera/composites';
import type { FactsPanelGroup } from '@drizztdourden08/tessera/composites';
import { useT } from '@drizztdourden08/brock-react';
import { StudioSection } from '@app/studio';
import { SlotStatusChip } from '../SlotStatusChip';
import { EmptyFile } from './sub-components/EmptyFile';
import { FileNameField } from './sub-components/FileNameField';
import type { FileTabProps } from './FileTab.type';

const FileTab = (props: FileTabProps) => {
  const { profileName, entry, locked, busy, onRename, onCreate, onDuplicate, onImport, onErase } = props;
  const { status, facts, mirrorMatches } = entry;
  const t = useT();
  const writable = !locked && !busy;

  const stats = useMemo<FactsPanelGroup[]>(() => [[
    { label: t('save-studio:facts.hearts'), value: facts?.hearts ?? 0, mono: true },
    { label: t('save-studio:facts.rupees'), value: facts?.rupees ?? 0, mono: true },
  ]], [t, facts]);

  const copies = useMemo<FactsPanelGroup[]>(() => [[
    {
      label: t('save-studio:file.checksum.label'),
      value: status === 'valid'
        ? <Status tone="success">{t('save-studio:file.checksum.valid')}</Status>
        : <Status tone="warning">{t('save-studio:file.checksum.main-fails')}</Status>,
    },
    {
      label: t('save-studio:file.mirror.label'),
      value: mirrorMatches
        ? <Status tone="success">{t('save-studio:file.mirror.matches')}</Status>
        : <Status tone="warning">{t('save-studio:file.mirror.differs')}</Status>,
    },
  ]], [t, status, mirrorMatches]);

  const heading = (
    <Flex gap="sm" align="center" wrap>
      <Text variant="title">
        {t('save-studio:file.heading', {
          profile: profileName, file: entry.slot + 1, name: entry.name ?? t('save-studio:slot.empty'),
        })}
      </Text>
      <SlotStatusChip status={status} />
    </Flex>
  );

  if (facts === null) {
    return (
      <Box className="save-studio__file">
        {heading}
        <EmptyFile damaged={status === 'damaged'} writable={writable} onCreate={onCreate} onImport={onImport} onErase={onErase} />
      </Box>
    );
  }

  return (
    <Box className="save-studio__file">
      {heading}
      {status === 'mirror-only' && <Callout tone="warning">{t('save-studio:file.mirror-only')}</Callout>}
      <FactsPanel groups={stats} layout="boxed" label={t('save-studio:facts.label')} />
      <StudioSection title={t('save-studio:file.title')}>
        <FileNameField name={entry.name ?? ''} writable={writable} onRename={onRename} />
        <FactsPanel groups={copies} layout="rows" label={t('save-studio:file.copies')} />
        <Text variant="caption" tone="muted">{t('save-studio:file.checksum.note')}</Text>
        <Flex gap="xs" wrap>
          <Button variant="secondary" size="sm" disabled={busy} onClick={onDuplicate}>{t('save-studio:file.duplicate')}</Button>
          <Button variant="secondary" size="sm" disabled={!writable} onClick={onImport}>{t('save-studio:file.import')}</Button>
          <Button variant="danger" size="sm" disabled={!writable} onClick={onErase}>{t('save-studio:file.erase')}</Button>
        </Flex>
      </StudioSection>
    </Box>
  );
};

export { FileTab };
