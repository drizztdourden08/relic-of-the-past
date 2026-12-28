/* @layer renderer-components @kind types */
import type { I18n, Text } from '@drizztdourden08/brock-core/i18n';
import type { InstalledPack } from '@rotp/hub-contracts';
import type { LanguageSetSummary } from '@rotp/languages';
import type { LanguageResult } from '@app/storage/languages-store/languages-store.type';
import type { PackRemovalBase } from '../pack-removal/pack-removal.type';

type SelectSet = (code: string | null) => void;

interface LanguageOutcome {
  success: boolean;
  message: string;
  code?: string;
}

interface LanguageCreationParams {
  refresh: () => Promise<void>;
  setSelected: SelectSet;
}

interface LanguageExtractionParams {
  refresh: () => Promise<void>;
  setSelected: SelectSet;
}

interface SettleExtractionParams {
  t: I18n['t'];
  text: (text: Text) => string;
  result: LanguageResult;
  refresh: () => Promise<void>;
  setSelected: SelectSet;
}

type LanguageDeleteParams = PackRemovalBase & { languages: readonly LanguageSetSummary[] };

interface LanguageManagerDisplayParams {
  languages: LanguageSetSummary[];
  packFor: (code: string) => InstalledPack | null;
}

export type {
  LanguageCreationParams, LanguageDeleteParams, LanguageExtractionParams,
  LanguageManagerDisplayParams, LanguageOutcome, SettleExtractionParams,
};
