/* @layer renderer-components @kind types */
import type { ReactNode } from 'react';
import type { HudDataPicture, HudVariableDef } from '@rotp/hud';

type Picture = string | HudDataPicture;

interface PictureFieldProps {
  label: string;
  hint?: ReactNode;
  value: Picture | undefined;
  onChange: (next: Picture | undefined) => void;
  required?: boolean;
  insideRepeat?: boolean;
}

interface FilePictureFieldProps {
  file: string;
  onPick: (file: string) => void;
  drawingsOnly?: boolean;
  label?: string;
  hint?: ReactNode;
}

interface LivePictureFieldProps extends Pick<PictureFieldProps, 'label' | 'onChange'> {
  bound: string;
  live: readonly HudVariableDef[];
}

interface PictureKindSwitchProps extends Omit<LivePictureFieldProps, 'bound'> {
  bound: string | null;
}

export type { FilePictureFieldProps, LivePictureFieldProps, PictureFieldProps, PictureKindSwitchProps };
