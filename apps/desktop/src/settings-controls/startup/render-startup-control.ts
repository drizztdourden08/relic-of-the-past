/* @layer renderer-app @kind logic */
import { createElement } from 'react';
import type { ReactNode } from 'react';
import { StartupRow } from './StartupRow';
import { STARTUP_ROW_KEYS } from './startup.constants';
import type { StartupRowKey } from './startup.type';

const isStartupKey = (key: string): key is StartupRowKey => (STARTUP_ROW_KEYS as string[]).includes(key);

const renderStartupControl = (key: string): ReactNode | null =>
  (isStartupKey(key) ? createElement(StartupRow, { settingKey: key }) : null);

export { renderStartupControl };
