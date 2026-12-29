/* @layer shared-game @kind types */
import type { ScreenId } from '../../types/ids';

type CastCondition = { screen?: ScreenId[]; subtype?: number };

type SceneName = 'credits' | 'intro';

type TargetCast =
  | { by: 'sprite'; spriteType: number; when?: CastCondition }
  | { by: 'follower'; follower: number }
  | { by: 'ancilla'; ancilla: number }
  | { by: 'scene'; scene: SceneName; entry: number }
  | { by: 'item'; receiptId: number };

export type { CastCondition, SceneName, TargetCast };
