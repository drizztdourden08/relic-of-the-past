/* @layer renderer-components @kind logic */
import { ACTIONS } from './apply-tool.constants';
import type { ToolInput, ToolResult } from './apply-tool.type';

const applyTool = (input: ToolInput): ToolResult => ACTIONS[input.tool](input);

export { applyTool };
