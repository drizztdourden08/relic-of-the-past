/* @layer renderer-app @kind types */
import type { WidgetDef } from '@drizztdourden08/brock-react';
import type { FoundMod, ModPage, ModSetting } from '@rotp/mods';

type ModRow =
  | { id: string; kind: 'setting'; mod: FoundMod; setting: ModSetting }
  | { id: string; kind: 'page'; mod: FoundMod; page: ModPage }
  | { id: string; kind: 'widget'; widget: WidgetDef };

export type { ModRow };
