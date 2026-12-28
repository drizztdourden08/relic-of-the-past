/* @layer renderer-app @kind logic */
import type { McpArgs, McpImage } from '@drizztdourden08/brock-mcp';
import { wasmSetPaused } from '@rotp/game-core';
import type { DevCore } from '@rotp/game-core';
import { toolArg } from '../dev-tools/tool-arg';
import { openReport } from './open-report';
import { parseCommands } from './parse-commands';
import { passFade } from './pass-fade';
import { PICTURE_NAME, REDRAW_FRAMES, SETTLE_CAUSES, SETTLE_FRAMES } from './play-turn.constants';
import type { TurnReport } from './play-turn.type';
import { runCommands } from './run-commands';
import { NAME_SHAPE, PNG } from './screenshot-tool.constants';
import { takeTurnPicture } from './turn-picture';
import { turnState } from './turn-state';
import { watchedPad } from './watched-pad';
import { withPad } from './with-pad';

const playTurn = async (core: DevCore, args: McpArgs, images: McpImage[]): Promise<TurnReport> => {
  openReport(core);
  const name = toolArg.text(args.name) ?? PICTURE_NAME;
  if (!NAME_SHAPE.test(name)) return { ok: false, error: 'name is letters, digits, - and _, at most 64' };
  const parsed = parseCommands(toolArg.text(args.commands));
  if ('error' in parsed) return { ok: false, error: parsed.error };
  const freeze = args.freeze !== false;
  const { run, picture } = await withPad(async (raw) => {
    const played = await runCommands({ core, raw, watched: watchedPad(core, raw) }, parsed.list);
    await raw.hold(0, SETTLE_CAUSES.includes(played.cause) ? SETTLE_FRAMES : REDRAW_FRAMES);
    await passFade(core, raw);
    return { run: played, picture: await takeTurnPicture(name) };
  });
  wasmSetPaused(freeze);
  const { did, stopped, partial, left } = run;
  const turn = { ok: true, did, stopped, partial, left, paused: freeze, ...turnState(core) };
  if ('error' in picture) return { ...turn, picture };
  const { image, ...shot } = picture;
  images.push({ data: image, mimeType: PNG });
  return { ...turn, picture: shot };
};

export { playTurn };
