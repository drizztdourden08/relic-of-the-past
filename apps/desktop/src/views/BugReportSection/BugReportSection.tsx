/* @layer renderer-components @kind component */
import { Stack } from '@drizztdourden08/tessera/primitives';
import { useHubSessionStore } from '@app/stores/hub-session';
import { BugReportRecordings } from '../BugReportRecordings';
import { useMergedExtras } from './behavior/useMergedExtras';
import { useReporterName } from './behavior/useReporterName';
import { ReporterNameField } from './sub-components/ReporterNameField';
import type { BugReportSectionProps } from './BugReportSection.type';

const BugReportSection = (props: BugReportSectionProps) => {
  const { setExtras, disabled } = props;
  const accountName = useHubSessionStore((s) => s.me?.user.displayName ?? '');
  const addExtras = useMergedExtras(setExtras);
  const model = useReporterName(addExtras);

  return (
    <Stack gap="md">
      <ReporterNameField model={model} accountName={accountName} disabled={disabled} />
      <BugReportRecordings setExtras={addExtras} disabled={disabled} />
    </Stack>
  );
};

export { BugReportSection };
