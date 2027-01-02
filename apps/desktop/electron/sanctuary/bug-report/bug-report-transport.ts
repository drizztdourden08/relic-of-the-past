/* @layer electron-main @kind logic */
import type { MainBugReportTransport } from '@drizztdourden08/brock-electron/main';
import { readToken } from '../../hub/token-store';
import { fileReport, messageOf } from '../submit-report';
import { mainText } from '../../lib/main-text';
import { FILE_FAILED_ERROR, SIGNED_OUT_ERROR } from './bug-report.constants';
import { attachmentHold } from './held-attachment';
import { packageAttachment } from './package-attachment';
import { receiptWithAttachment } from './receipt-with-attachment';
import { refusalOf } from './refusal-of';
import { reportRequest } from './report-request';
import { reportSnapshotOf } from './report-snapshot-of';

const sanctuaryBugReportTransport: MainBugReportTransport = async (payload, ctx) => {
  if (!(await readToken())) return { success: false, error: mainText(SIGNED_OUT_ERROR) };
  const refusal = refusalOf(payload);
  if (refusal !== null) return { success: false, error: mainText(refusal) };
  await attachmentHold.release();
  const snapshot = reportSnapshotOf(payload);
  const { built, error } = await packageAttachment(ctx, { ...payload, extras: undefined }, snapshot);
  try {
    const filed = await fileReport(reportRequest(payload, snapshot, built?.zip ?? null));
    return { success: true, value: await receiptWithAttachment(filed, built, error) };
  } catch (err) {
    return { success: false, error: messageOf(err, mainText(FILE_FAILED_ERROR)) };
  } finally {
    if (built) await attachmentHold.discardUnlessHeld(built);
  }
};

export { sanctuaryBugReportTransport };
