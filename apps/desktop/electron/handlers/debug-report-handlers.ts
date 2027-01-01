/* @layer electron-main @kind logic */
import type { HandlerGroup } from '@drizztdourden08/brock-electron/main';
import { registerDebugReportHandlers } from '../diagnostics/debug-report/ipc-handlers';
import { registerPerformanceLogHandlers } from '../diagnostics/performance-log/ipc-handlers';

const debugReportHandlers: HandlerGroup = {
  id: 'debug-report',
  register: (ctx) => {
    registerDebugReportHandlers(ctx);
    registerPerformanceLogHandlers();
  },
};

export { debugReportHandlers };
