/* @layer renderer-lib @kind logic */
import { getPlatform } from '@drizztdourden08/brock-react';
import type { CreateSocket } from '@drizztdourden08/brock-randomizer/archipelago';
import { createMainSocket } from '@drizztdourden08/brock-randomizer/renderer';
import { LOBBY_PATH } from '@drizztdourden08/archipelia-lobby-protocol';
import { homeTargetOf } from './home-target-of';
import { homeTrouble } from './home-trouble';
import { lateSocket } from './late-socket';
import { plainLine } from './plain-line';
import { problemOf } from './problem-of';
import { provenLine } from './proven-line';

const lobbySocketFor = (code: string | null): CreateSocket => (url) => {
  homeTrouble.set(null);
  const target = homeTargetOf(url);
  const port = getPlatform().homeLink;
  if (target === null || target.isOwnComputer || port === undefined) return createMainSocket(url);
  return lateSocket(async (events) => {
    const opened = await provenLine(port, { host: target, code, path: LOBBY_PATH }, events);
    if ('line' in opened) return opened.line;
    const problem = problemOf(opened.reason);
    if (port.takesPlain && 'ok' in opened && (problem === 'old-host' || problem === 'no-code')) return plainLine(createMainSocket, url, events);
    homeTrouble.set(problem);
    return null;
  });
};

export { lobbySocketFor };
