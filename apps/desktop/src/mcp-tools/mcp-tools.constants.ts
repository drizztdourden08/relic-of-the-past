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
  listExits: 'rotp_list_exits',
  standAtExit: 'rotp_stand_at_exit',
  goThroughExit: 'rotp_go_through_exit',
  walkTo: 'rotp_walk_to',
  listItems: 'rotp_list_items',
  listSprites: 'rotp_list_sprites',
  listObjects: 'rotp_list_objects',
  collectItems: 'rotp_collect_items',
  clearScreen: 'rotp_clear_screen',
  useItem: 'rotp_use_item',
  action: 'rotp_action',
  invincible: 'rotp_invincible',
  screenshot: 'rotp_screenshot',
  waitUntil: 'rotp_wait_until',
  saveState: 'rotp_save_state',
} as const;

export { MCP_TOOL_NAMES };
