/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { useT, useText } from '@drizztdourden08/brock-react';
import { Callout, Field, Select, Stack, TextInput } from '@drizztdourden08/tessera/primitives';
import { REPORTER_PLATFORMS } from '@rotp/hub-contracts';
import { PROBLEM_TEXTS } from '../BugReportSection.constants';
import type { ReporterNameFieldProps } from './ReporterNameField.type';

const ReporterNameField = (props: ReporterNameFieldProps) => {
  const { model: { platform, name, problem, setPlatform, setName }, accountName, disabled } = props;
  const t = useT();
  const text = useText();
  const options = useMemo(() => REPORTER_PLATFORMS.map(({ id, label }) => ({
    value: id, label: id === 'other' ? t('views-bug-report-section:platform.other') : label,
  })), [t]);

  return (
    <Stack gap="sm">
      <Callout tone="warning" title={t('views-bug-report-section:public.title')}>{t('views-bug-report-section:public.text')}</Callout>
      <Field label={t('views-bug-report-section:platform.label')} width="full">
        <Select value={platform} options={options} disabled={disabled} onChange={setPlatform} />
      </Field>
      <Field
        label={t('views-bug-report-section:name.label')}
        hint={t('views-bug-report-section:name.hint', { account: accountName })}
        error={problem === null ? undefined : text(PROBLEM_TEXTS[problem])}
        width="full"
      >
        <TextInput value={name} disabled={disabled} autoComplete="off" onChange={(event) => setName(event.target.value)} />
      </Field>
    </Stack>
  );
};

export { ReporterNameField };
