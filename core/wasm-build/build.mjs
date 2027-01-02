/* @layer core-wasm-build @kind build */
import { spawnSync } from 'node:child_process';
import { mkdirSync, existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const here = import.meta.dirname;
const zelda3 = resolve(here, '..', 'zelda3');
const hooks = resolve(here, '..', 'game-hooks');
const outputDir = resolve(here, '..', '..', 'apps', 'desktop', 'public', 'wasm');
const callTables = 'packages/run-proof/src/calls/table';

const z = (...p) => join(zelda3, ...p);
const h = (...p) => join(hooks, ...p);

const gameSrcs = [
  'ancilla', 'attract', 'audio', 'config', 'dungeon', 'ending', 'hud', 'load_gfx',
  'messaging', 'misc', 'nmi', 'overlord', 'overworld', 'player', 'player_oam', 'poly',
  'select_file', 'spc_player', 'sprite', 'sprite_main', 'tagalong', 'tile_detect',
  'util', 'zelda_rtl',
].map((f) => z('src', `${f}.c`));

const snesSrcs = [
  'dma', 'dsp', 'ppu',
].map((f) => z('snes', `${f}.c`));

const hookSrcs = [
  'mods/mod_gate', 'mods/mod_hooks', 'mods/mod_lines', 'mods/missing_room', 'mods/mod_tables', 'mods/mod_enter', 'mods/mod_people', 'mods/mod_enemy', 'mods/mod_items', 'mods/mod_answers', 'mods/mod_spoken_prices', 'mods/mod_cauldrons', 'mods/mod_moves', 'mods/mod_shop', 'song_banks', 'session_marks', 'calculation', 'companions', 'minigames/seed_runs', 'room_change_end', 'area_graphics', 'animated_bush', 'carried_bush', 'corrected_tiles', 'corrected_tiles_draw', 'corrected_tiles_area', 'original_quirks', 'message_items', 'palace_way_out', 'room_change_step', 'dead_end_guard', 'room_in_play',
  'stream_frame', 'enemies/enemy_burn', 'floor_switch', 'smooth_shutters',
  'seam_pieces', 'seam_colors', 'seam_veil', 'seam_moat', 'seam_corner', 'seam_crowns', 'fluid/fluid_world', 'fluid/fluid_border', 'fluid/fluid_body', 'fluid/fluid_ground', 'fluid/fluid_bird', 'fluid/fluid_bird_draw', 'fluid/oam_by_sprite', 'fluid/bird_picture', 'fluid/fluid_regrow', 'fluid/smoke', 'fluid/smoke_cover', 'fluid/smoke_picture', 'fluid/fluid_view', 'fluid/fluid_bounds', 'fluid/fluid_lock', 'fluid/fluid_under', 'fluid/fluid_sleep', 'fluid/fluid_left', 'fluid/fluid_return', 'fluid/fluid_sound', 'fluid/fluid_host', 'fluid/fluid_light', 'fluid/fluid_cover', 'fluid/fluid_door', 'fluid/fluid_room_view', 'fluid/fluid_room', 'fluid/fluid_places', 'fluid/fluid_below', 'fluid/fluid_sight', 'fluid/fluid_veil', 'fluid/fluid_stairs', 'fluid/fluid_player',
  'game_hooks', 'state_queries', 'state_queries_sprites', 'state_queries_grids',
  'state_queries_room_grid', 'state_queries_progress',
  'state_queries_tables', 'state_queries_rooms', 'state_queries_room_exits',
  'state_queries_room_objects', 'attr_grid_state', 'gated_empty', 'receive_counters',
  'sim_queries', 'sim_queries_overworld', 'sim_triggers', 'item_overrides', 'check_triggers', 'check_triggers_world', 'ui_state', 'cheats', 'haptic_events',
  'receipt_grant', 'receipt_pay', 'receipt_messages', 'receipt_pages', 'receipt_gfx_guard', 'receipt_tile_decode', 'npc_overrides', 'npc_substitution_taken', 'stumpy_gift', 'smith_sword', 'mushroom_held', 'shared_slots', 'shared_slots_menu', 'drop_overrides',
  'standing_overrides', 'shop_overrides', 'shop_table', 'shop_payment', 'shop_refusal', 'shop_draw', 'world_item_draws', 'receipt_sprite_draw', 'receipt_ancilla_draws',
  'sprite_art_slots', 'shop_symbols',
  'rupee_gem_draw', 'rupee_holdup_draw', 'item_sheen', 'item_sheen_holdup', 'session_dialogue',
  'upgrade_grants', 'progressive_grants', 'scripted_grants', 'pond_plan', 'pond_toss_draw', 'pond_gem_tiles', 'pond_probes', 'wish_pond_plan', 'wish_pond_visit', 'pond_demands', 'pond_toss_queue', 'pond_demand_items', 'pond_demand_toss', 'pond_demand_visit',
  'capacity_profile', 'wallet_grants',
  'capacity_progressive', 'capacity_fixed_lines', 'capacity_probes', 'upgrade_icon', 'upgrade_bonus', 'gear_icon',
  'prize_grants', 'prize_probes', 'boss_receipt_gate', 'boss_exit_gate', 'prize_presentation', 'crystal_scene', 'map_prize_marks', 'map_moved_marks', 'fairy_proximity',
  'dungeon_item_grants', 'key_bundles', 'universal_keys', 'seed_goal', 'seed_goal_picture', 'start_items', 'start_gear', 'start_gear_tiers', 'dungeon_item_probes', 'two_lock_doors', 'sprite_replace_probe',
  'player_sprite', 'player_sprite_map', 'transition_events', 'state_queries_combat', 'state_queries_oam',
  'state_queries_pose', 'zspr', 'other_players', 'other_players_pose', 'other_players_block', 'other_players_sheets', 'other_players_palette', 'other_players_line', 'hero_pose', 'shared_progress', 'shared_progress_values', 'shared_progress_room', 'shared_progress_draw', 'shared_progress_area', 'shared_progress_pickups',
  'item_power', 'swordless_paths', 'story_events', 'story_probes', 'story_barrier', 'story_status', 'events/event_ledger', 'events/event_watch', 'events/event_receipts', 'retro_bow', 'retro_drops', 'retro_shelf', 'retro_quiver_icon', 'archery_host',
  'dark_room_lights', 'file_name_prefill', 'language_screens', 'language_screens_assets', 'language_screens_hud_tiles', 'language_screens_hud_extra', 'language_screens_font', 'language_screens_latin', 'language_screens_copy',
  'language_ja_mode', 'language_ja_naming', 'name_grid_input', 'name_grid_latin', 'file_select_host', 'file_select_start', 'file_select_input', 'name_entry_host', 'file_select_pictures', 'ja_layout_words', 'language_ja_file_draw', 'language_ja_player_name', 'select_layout', 'ja_graphics', 'ja_graphics_title', 'select_us_ja_labels', 'select_us_ja_stripes', 'select_us_ja_frame', 'select_us_ja_name_grid', 'select_us_ja_name_header', 'select_us_ja_naming', 'select_screen_gfx',
  'host_gates', 'hud_override', 'dialog_pacing', 'dialog_mirror', 'dialog_measure', 'dialog_presence', 'dialog_suppress', 'dialog_show_native', 'dialog_hook_state', 'dialog_glyphs', 'dialog_highlight', 'dialog_highlight_draw', 'dialog_extra_glyphs', 'dialog_letter_bank', 'dialog_wide_glyphs', 'running_man', 'music_hooks', 'sound_hooks',
  'view_gates', 'attract_view', 'spotlight_growth', 'attract_sprites', 'iris_wide', 'step_on_map', 'hide_space_beyond_walls', 'fixed_picture_edges',
  'room_clear_reach', 'sprite_room_reach', 'world_scroll_carry', 'mirror_wave_view', 'world_range_rows', 'entrance_fade_view', 'world_map_view', 'south_rows', 'original_view', 'scroll_both_areas',
  'wallmaster_gate', 'enemies/enemy_way_out', 'walk_speed', 'statue_hold', 'statue_room', 'turn_dash_end', 'bunny_receipt', 'flute_dig_spot', 'minigames/maze_field', 'minigames/maze_race', 'minigames/minigame_lists', 'minigames/minigame_prices', 'minigames/demand_payment', 'minigames/chest_games', 'minigames/digging_list', 'minigames/archery_goals', 'minigames/archery_count','medallion_gates', 'medallion_signs', 'room_sprite_clear', 'telepathic_hints', 'seed_refusal', 'seen_items', 'seller_prices', 'teller_visits', 'open_start', 'bush_secrets', 'moved_entrances', 'door_spots', 'pot_secrets', 'tower_door', 'enemies/enemy_groups', 'enemies/enemy_numbers', 'enemies/enemy_harm', 'enemies/enemy_drops', 'enemies/thieves', 'enemies/enemy_places', 'enemies/boss_arenas', 'enemies/boss_arena_sprites', 'enemies/boss_arena_shell', 'enemies/boss_arena_scroll', 'one_hit', 'traps/seed_traps', 'traps/trap_effects', 'traps/trap_look', 'traps/trap_picture', 'traps/trap_reveal_art', 'traps/trap_start', 'traps/trap_online', 'flying_tiles', 'flying_tiles_table', 'flying_tiles_place', 'flying_tiles_floor',
  'grove/grove_gate', 'grove/grove_host', 'grove/grove_talk', 'grove/grove_save', 'grove/grove_rules', 'grove/grove_items', 'grove/grove_math', 'grove/grove_stage', 'grove/grove_art', 'grove/grove_camera', 'grove/grove_ring', 'grove/grove_ball', 'grove/grove_ball_move', 'grove/grove_ball_hits', 'grove/grove_ball_draw', 'grove/grove_pots', 'grove/grove_pots_mix', 'grove/grove_pots_draw',
  'flight/flight_rules', 'flight/flight_landing', 'flight/flight_map',
  'open_world', 'open_world_doors', 'open_world_floors', 'open_world_sprites', 'open_world_harm', 'open_world_flute',
  'cut_soldier_helmet', 'cut_duck_wing', 'cut_cannon_trooper', 'cut_eastern_symbol', 'cut_bully_friend',
  'cut_quarter_magic', 'cut_text_load', 'cut_wanted_sign', 'cut_hylian_glyphs', 'cut_skull_statue',
  'cheat_lighting', 'cheat_wallet', 'cheat_unblock', 'cheat_check_mark', 'cheat_inventory', 'gift_keep_tier', 'cheat_capacity', 'dev_frame_dump',
  'dev_teleport_state', 'dev_teleport_position', 'dev_teleport_place', 'dev_teleport_overworld',
  'dev_teleport_room', 'dev_teleport_front', 'dev_memory', 'dev_walk_cell', 'dev_walk_sim', 'dev_walk_pass', 'dev_walk_field', 'dev_walk_grid', 'path_view', 'path_secret', 'dev_room_secrets', 'dev_hit_damage',
  'title_override', 'title_mirror', 'title_skip', 'title_ja',
  'host_menu', 'host_menu_gear', 'host_map', 'item_numbers',
  'save_studio_enter_file',
  'gba_alttp', 'gba_dungeon_room', 'gba_dungeon_gfx', 'gba_pyramid_entrance', 'gba_save_bank', 'gba_camera_bounds', 'gba_baked_room',
  'gba_teleport_arrival', 'gba_room_rescue', 'gba_torches', 'gba_dive_tint', 'gba_water_room',
  'gba_baked_layers', 'gba_fixture_palettes', 'gba_water_blend', 'gba_water_scroll', 'gba_open_sides',
  'gba_dialogue', 'gba_gatekeeper', 'gba_gatekeeper_offer', 'gba_text_fit', 'gba_dark_mask_room', 'gba_room_objects', 'gba_vertical_door', 'gba_room_fade',
  'gba_boss', 'gba_boss_music', 'gba_boss_helmasaur', 'gba_boss_helmasaur_eye', 'gba_boss_mothula', 'gba_boss_mothula_circle', 'gba_boss_mothula_bees', 'gba_boss_mothula_draw',
  'gba_boss_arrghus', 'gba_boss_arrghus_swim', 'gba_boss_arrghi', 'gba_boss_blind', 'gba_boss_blind_intro', 'gba_boss_blind_rounds', 'gba_boss_blind_head',
  'gba_person', 'gba_quest_rooms', 'gba_lumberjack', 'gba_lumberjack_record', 'gba_riddle_catch', 'gba_quest_receipt', 'gba_carvings', 'gba_basket_panel',
  'gba_hosted_sprites', 'gba_like_like', 'gba_sound_ids', 'gba_room_sprite_palettes', 'gba_room_overlords',
  'gba_shield_shop', 'gba_mirror_shelf', 'gba_entrance_palace', 'gba_tones', 'gba_side_chambers', 'gba_dungeon_items',
  'gba_dark_link', 'gba_dark_link_aim', 'gba_dark_link_entry', 'gba_dark_link_moves', 'gba_dark_link_phases',
  'gba_dark_link_attacks', 'gba_dark_link_charge', 'gba_dark_link_strike', 'gba_dark_link_draw', 'gba_dark_link_scene',
  'gba_dark_link_colours', 'gba_dark_link_swords', 'gba_dark_link_intro',
  'gba_room_object_replay', 'gba_room_tags', 'gba_hurt_pits', 'gba_push_blocks', 'gba_pot_secrets', 'gba_warp_fade', 'gba_quadrant_door',
  'gba_sword_parts', 'gba_altar_sword', 'gba_sword_receipt', 'gba_sword_world_art', 'gba_menu_parts', 'gba_menu_state',
  'gba_ending', 'gba_ending_places', 'gba_ending_caption', 'gba_ending_cast', 'gba_ending_cast_outdoors', 'gba_ending_cast_rooms',
  'gba_ending_scripts', 'gba_ending_script_events', 'gba_ending_actors', 'gba_ending_actors_own', 'gba_staff_roll',
  'ap_received_index', 'ap_room_hash', 'foreign_item', 'foreign_icon', 'foreign_icon_bank', 'sprite_replace', 'sprite_replace_tags', 'sprite_replace_table', 'sprite_replace_watch', 'sprite_replace_palette', 'sprite_replace_items', 'sprite_replace_icons', 'room_patch', 'death_link', 'run_clock', 'game_time', 'blow_facts', 'map_memory', 'map_places', 'map_live_pits', 'world_map_facts', 'host_bird_map', 'light_scene', 'light_scene_mask', 'light_scene_entries', 'wading_pose', 'light_blades', 'light_scene_cast', 'light_scene_bodies', 'light_scene_tiles', 'next_land', 'light_scene_plain', 'light_scene_price', 'shown_area', 'light_unpaint', 'light_unpaint_map', 'light_unpaint_table', 'hd_weather', 'puddle_steps', 'dim_flashes', 'dim_flashes_veil', 'light_parts', 'light_hidden', 'player_draw_state',
  ...readdirSync(h('handheld')).filter((name) => name.endsWith('.c')).map((name) => `handheld/${name.slice(0, -2)}`),
].map((f) => h(`${f}.c`));

const emMain = [
  'emscripten_main.c', 'emscripten_sdl.c', 'emscripten_api.c', 'emscripten_io.c',
  'emscripten_pacing.c', 'emscripten_performance.c', 'emscripten_sound_preview.c', 'emscripten_volumes.c', 'emscripten_clean_frame.c', 'emscripten_bare_frame.c', 'emscripten_original_frame.c', 'emscripten_still_frame.c', 'emscripten_piece_frame.c', 'emscripten_view.c', 'emscripten_replay.c',
  'emscripten_debug_gba.c', 'object_probe.c', 'room_probe.c',
].map((f) => join(here, f));

const cflags = [
  '-O2', '-g2',
  '-I', zelda3,
  '-I', hooks,
  '-DSYSTEM_VOLUME_MIXER_AVAILABLE=0',
  '-Wno-unused-function',
  '-Wno-unused-variable',
];

const emflags = [
  '-sUSE_SDL=2',
  '-sWASM=1',
  '-sSTACK_SIZE=4194304',
  '-sALLOW_MEMORY_GROWTH=1',
  '-sINITIAL_MEMORY=67108864',
  '-sFORCE_FILESYSTEM=1',
  '-sMODULARIZE=1',
  '-sEXPORT_NAME=Zelda3',
  "-sEXPORTED_FUNCTIONS=['_main','_malloc','_free']",
  "-sEXPORTED_RUNTIME_METHODS=['ccall','cwrap','FS','HEAPU8']",
];

const callsWithoutGroup = () => {
  const folder = resolve(here, '..', '..', callTables);
  const tables = readdirSync(folder).map((name) => readFileSync(join(folder, name), 'utf8')).join('\n');
  const glue = readFileSync(join(outputDir, 'zelda3.js'), 'utf8');
  const calls = new Set([...glue.matchAll(/\b_(Wasm[A-Z]\w*)/g)].map(([, name]) => name));
  return [...calls].filter((name) => !tables.includes(`'${name}'`)).sort();
};

const checkRaceCalls = () => {
  const missing = callsWithoutGroup();
  if (missing.length === 0) return;
  const text = [
    `The check of a race does not know: ${missing.join(', ')}.`,
    `Name each one in the file of its group in ${callTables}/ (read-calls when it changes nothing in the game).`,
    'The groups stand in docs/architecture/run-proof.md. Until then a race that uses the call ends as "Not certain".',
  ].join('\n');
  if (!process.env.CI) {
    console.warn(`\nWARNING. ${text}\nGitHub refuses it.`);
    return;
  }
  console.error(`\n${text}`);
  process.exit(1);
};

const run = () => {
  if (!existsSync(outputDir)) mkdirSync(outputDir, { recursive: true });

  const args = [
    ...cflags,
    ...emMain,
    ...gameSrcs,
    ...snesSrcs,
    ...hookSrcs,
    '-o', join(outputDir, 'zelda3.js'),
    ...emflags,
  ];

  console.log('============================================');
  console.log('Building zelda3 WASM...');
  console.log('============================================');

  const rspDir = mkdtempSync(join(tmpdir(), 'zelda3-emcc-'));
  const rsp = join(rspDir, 'args.rsp.utf-8');
  const escapeArg = (a) => {
    const escaped = a.replace(/[\\"']/g, (c) => `\\${c}`);
    return escaped.includes(' ') ? `"${escaped}"` : escaped;
  };
  writeFileSync(rsp, `${args.map(escapeArg).join('\n')}\n`);

  const isWin = process.platform === 'win32';
  const cmd = isWin ? process.env.COMSPEC || 'cmd.exe' : 'emcc';
  const spawnArgs = isWin ? ['/c', 'emcc', `@${rsp}`] : [`@${rsp}`];

  const result = spawnSync(cmd, spawnArgs, { stdio: 'inherit', windowsHide: true });
  rmSync(rspDir, { recursive: true, force: true });
  if (result.status !== 0) {
    console.error('\nBUILD FAILED');
    process.exit(result.status ?? 1);
  }

  writeFileSync(join(outputDir, 'package.json'), `${JSON.stringify({ type: 'commonjs' })}\n`);

  console.log('\n============================================');
  console.log('Build successful.');
  console.log(`Output: ${join(outputDir, 'zelda3.js')}`);
  console.log(`        ${join(outputDir, 'zelda3.wasm')}`);
  console.log('============================================');

  const probe = spawnSync(process.execPath, [join(here, 'layout-probe.mjs')], { stdio: 'inherit', windowsHide: true });
  if (probe.status !== 0) {
    console.error('\nSave state layout probe FAILED. The format id was not refreshed.');
    process.exit(probe.status ?? 1);
  }
  checkRaceCalls();
};

run();
