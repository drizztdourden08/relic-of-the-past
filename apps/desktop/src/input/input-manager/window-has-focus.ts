/* @layer renderer-lib @kind logic */
import { isAutomationLaunch } from '@drizztdourden08/brock-react';

const windowHasFocus = (): boolean => document.hasFocus() || isAutomationLaunch();

export { windowHasFocus };
