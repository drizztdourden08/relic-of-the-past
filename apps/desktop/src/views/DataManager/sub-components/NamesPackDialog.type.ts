/* @layer renderer-components @kind types */
import type { ReactNode } from 'react';
import type { Message } from '@drizztdourden08/brock-core/i18n';

type NamesPackDialogText = { title: Message; message: Message; confirm: Message };

interface NamesPackDialogProps {
  open: boolean;
  text: NamesPackDialogText;
  blocked: boolean;
  onConfirm: () => Promise<unknown>;
  onClose: () => void;
  children: ReactNode;
}

export type { NamesPackDialogProps, NamesPackDialogText };
