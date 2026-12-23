/* @layer renderer-app @kind constants */
const MCP_TOOL_NAMES = {
  currentScreen: 'rotp_current_screen',
  checkLocation: 'rotp_check_location',
  teleport: 'rotp_teleport',
  gameState: 'rotp_game_state',
  readMemory: 'rotp_read_memory',
  writeMemory: 'rotp_write_memory',
  statusGet: 'rotp_status_get',
  statusSet: 'rotp_status_set',
  press: 'rotp_press',
} as const;

export { MCP_TOOL_NAMES };
