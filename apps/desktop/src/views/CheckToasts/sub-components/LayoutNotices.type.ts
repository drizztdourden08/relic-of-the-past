/* @layer renderer-components @kind types */
import type { NoticeEntry } from '@drizztdourden08/brock-randomizer/archipelago';
import type { RunContext } from '@rotp/game-data';
import type { LayoutNoticeSkin } from '@app/hooks/hooks.type';
import type { CheckToastEntry } from '../CheckToasts.type';

interface LayoutNoticesProps {
  skin: LayoutNoticeSkin;
  checks: readonly CheckToastEntry[];
  notices: readonly NoticeEntry[];
  shown: readonly string[];
  run: RunContext;
  onDismiss: (id: string) => void;
}

export type { LayoutNoticesProps };
