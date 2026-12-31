/* @layer renderer-app @kind types */
import type { WidgetDef } from '@drizztdourden08/brock-react';
import type { FoundMod, ModAction, ModPage, ModSetting } from '@rotp/mods';

type ModRow =
  | { id: string; kind: 'setting'; mod: FoundMod; setting: ModSetting }
  | { id: string; kind: 'page'; mod: FoundMod; page: ModPage }
  | { id: string; kind: 'action'; mod: FoundMod; action: ModAction }
  | { id: string; kind: 'widget'; widget: WidgetDef };

export type { ModRow };
