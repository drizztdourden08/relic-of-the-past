/* @layer renderer-components @kind types */
import type { ReactNode } from 'react';
import type { HudDataPicture } from '@rotp/hud';

type Picture = string | HudDataPicture;

interface PictureFieldProps {
  label: string;
  hint?: ReactNode;
  value: Picture | undefined;
  onChange: (next: Picture | undefined) => void;
  required?: boolean;
  insideRepeat?: boolean;
}

interface FilePictureFieldProps { file: string; onPick: (file: string) => void }

export type { FilePictureFieldProps, PictureFieldProps };
