/* @layer renderer-lib @kind logic */
import { getPlatform } from '@drizztdourden08/brock-react';
import { createBrowserSocket } from '@drizztdourden08/brock-randomizer/archipelago';
import type { CreateSocket } from '@drizztdourden08/brock-randomizer/archipelago';
import { ROOM_PATH } from './home-link.constants';
import type { HomeProblem, PlaceReader } from './home-link.type';
import { homeTargetOf } from './home-target-of';
import { homeTrouble } from './home-trouble';
import { lateSocket } from './late-socket';
import { plainLine } from './plain-line';
import { problemOf } from './problem-of';
import { provenLine } from './proven-line';

const mayStayPlain = (problem: HomeProblem | null): boolean => problem !== 'not-host' && problem !== 'expired';

const roomSocketFor = (readPlace: PlaceReader): CreateSocket => (url) => {
  homeTrouble.set(null);
  const target = homeTargetOf(url);
  const port = getPlatform().homeLink;
  if (target === null || target.isOwnComputer || port === undefined) return createBrowserSocket(url);
  return lateSocket(async (events) => {
    const place = await readPlace();
    const lobby = place === null ? null : homeTargetOf(place.server);
    const opened = place === null || lobby?.host !== target.host
      ? null
      : await provenLine(port, { host: lobby, code: place.code, path: `${ROOM_PATH}${target.port}` }, events);
    if (opened !== null && 'line' in opened) return opened.line;
    const problem = opened === null ? 'plain-room' : problemOf(opened.reason);
    if (port.takesPlain && mayStayPlain(problem)) return plainLine(createBrowserSocket, url, events);
    homeTrouble.set(problem);
    return null;
  });
};

export { roomSocketFor };
