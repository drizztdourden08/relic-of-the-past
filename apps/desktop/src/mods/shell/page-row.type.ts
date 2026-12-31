/* @layer renderer-app @kind types */
import type { RendererModule } from '@drizztdourden08/brock-react';
import type { ModRow } from '../mod-rows.type';

type PageRow = Extract<ModRow, { kind: 'page' }>;

type SettingRow = Extract<ModRow, { kind: 'setting' }>;

interface KnownModule {
  language: string;
  module: RendererModule;
}

export type { KnownModule, PageRow, SettingRow };
