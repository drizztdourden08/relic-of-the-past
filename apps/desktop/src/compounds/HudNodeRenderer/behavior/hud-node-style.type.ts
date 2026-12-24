/* @layer renderer-hud @kind types */
import type { CSSProperties } from 'react';

type StyleScope = Readonly<Record<string, number>>;

interface PlateBox {
  unit: number;
  css: CSSProperties;
}

export type { PlateBox, StyleScope };
