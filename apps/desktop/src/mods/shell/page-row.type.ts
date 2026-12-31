/* @layer renderer-app @kind types */
import type { ModRow } from '../mod-rows.type';

type PageRow = Extract<ModRow, { kind: 'page' }>;

type SettingRow = Extract<ModRow, { kind: 'setting' }>;

export type { PageRow, SettingRow };
