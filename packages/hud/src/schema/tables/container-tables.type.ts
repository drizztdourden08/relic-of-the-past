/* @layer shared-hud @kind types */
import type { HudBox, HudFlexContainer } from '../../types/hud-node';

type OwnFields<T> = Omit<T, keyof HudBox | 'kind' | 'layout'>;

type SharedFields = Pick<HudFlexContainer, 'gap' | 'guide' | 'scroll' | 'children'>;

export type { OwnFields, SharedFields };
