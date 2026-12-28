/* @layer renderer-components @kind types */
import type { NameFitTone } from '../names.type';

type FitReportRow = {
  id: string;
  where: string;
  problem: string;
  tone: NameFitTone;
  names: string;
  entryId: number | null;
};

type FitReportWords = {
  where: string;
  problem: string;
  names: string;
  open: string;
  empty: string;
};

type FitReportProps = {
  rows: FitReportRow[];
  words: FitReportWords;
  onOpen?: (entryId: number) => void;
};

type FitReportRowProps = {
  row: FitReportRow;
  words: FitReportWords;
  onOpen?: (entryId: number) => void;
};

export type { FitReportProps, FitReportRow, FitReportRowProps, FitReportWords };
