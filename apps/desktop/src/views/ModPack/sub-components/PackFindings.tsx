/* @layer renderer-components @kind component */
import { useT, useText } from '@drizztdourden08/brock-react';
import { Callout, SectionHeader, Stack } from '@drizztdourden08/tessera/primitives';
import { findingText } from '@app/mods/text/finding-text';
import type { PackFindingsProps } from '../ModPack.type';

const PackFindings = (props: PackFindingsProps) => {
  const { findings } = props;
  const t = useT();
  const text = useText();
  const isHeld = findings.some(({ level }) => level === 'error');

  return (
    <Stack as="section" gap="sm" aria-label={t('mods-pack:findings')}>
      <SectionHeader level={2} title={t('mods-pack:findings')} />
      {findings.length === 0 && <Callout tone="success">{t('mods-pack:findings.none')}</Callout>}
      {isHeld && <Callout tone="info">{t('mods-pack:findings.held')}</Callout>}
      {findings.map(({ level, file, line, problem }, at) => (
        <Callout key={`${file}-${line ?? 0}-${problem.kind}-${at}`} tone={level === 'error' ? 'danger' : 'warning'} title={line === undefined ? file : t('mods-pack:place', { file, line })}>
          {text(findingText(problem))}
        </Callout>
      ))}
    </Stack>
  );
};

export { PackFindings };
