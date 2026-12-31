/* @layer renderer-components @kind types */
import type { BugReportSectionProps as DialogSectionProps } from '@drizztdourden08/brock-react';
import type { ReporterNameProblem, ReporterPlatform } from '@rotp/hub-contracts';

type BugReportSectionProps = DialogSectionProps;

type SetExtras = DialogSectionProps['setExtras'];

interface ReporterNameModel {
  platform: ReporterPlatform;
  name: string;
  problem: ReporterNameProblem | null;
  setPlatform: (platform: string) => void;
  setName: (name: string) => void;
}

export type { BugReportSectionProps, ReporterNameModel, SetExtras };
