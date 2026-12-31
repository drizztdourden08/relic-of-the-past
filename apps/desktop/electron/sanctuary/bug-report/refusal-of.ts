/* @layer electron-main @kind logic */
import type { BugReportPayload } from '@drizztdourden08/brock-core/types';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { readReporterName, reporterNameProblem, submitReportSchema } from '@rotp/hub-contracts';
import { BAD_CONTACT_ERROR, BAD_NAME_ERROR } from './bug-report.constants';

const refusalOf = ({ contact, extras }: BugReportPayload): Text | null => {
  if (!submitReportSchema.shape.contactEmail.safeParse(contact ?? null).success) return BAD_CONTACT_ERROR;
  const name = readReporterName(extras?.reporterName);
  return name && reporterNameProblem(name) !== null ? BAD_NAME_ERROR : null;
};

export { refusalOf };
