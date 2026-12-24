/* @layer renderer-components @kind types */
import type { ReactNode } from 'react';
import type { GlyphPack } from '@rotp/input-mapping';
import type { HudElement, HudElementSpec } from '@rotp/hud';

type SetElement = <T extends HudElementSpec>(patch: Partial<T>) => void;

interface ContentSurroundings {
  scope: Readonly<Record<string, number>>;
  insideRepeat?: boolean;
  glyphPacks: readonly GlyphPack[];
  selectedId: string | null;
  onSelectNode: (id: string) => void;
}

interface ContentSectionProps extends ContentSurroundings {
  node: HudElement;
  onPatch: (patch: Partial<HudElement>) => void;
}

interface ElementContentProps<T extends HudElementSpec = HudElementSpec> extends ContentSurroundings {
  spec: T;
  onChange: SetElement;
}

type ElementContent<T extends HudElementSpec = HudElementSpec> = (props: ElementContentProps<T>) => ReactNode;

type ElementContentTable = {
  readonly [K in HudElementSpec['type']]?: ElementContent<Extract<HudElementSpec, { type: K }>>;
};

export type { ContentSectionProps, ElementContent, ElementContentProps, ElementContentTable };
