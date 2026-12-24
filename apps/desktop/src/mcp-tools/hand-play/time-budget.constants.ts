/* @layer renderer-app @kind constants */
const CALL_BUDGET_MS = 10_000;
const HOLD_CHUNK_FRAMES = 10;
const WALK_ON_HINT = 'a call may not run longer than 10 seconds: call again with the same arguments to go on from here';
const PLAY_ON_HINT = 'a call may not run longer than 10 seconds: play the frames left (frames and then, less ran) with rotp_press';

export { CALL_BUDGET_MS, HOLD_CHUNK_FRAMES, PLAY_ON_HINT, WALK_ON_HINT };
