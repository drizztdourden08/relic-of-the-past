/* @layer electron-main @kind logic */
import type { TLSSocket } from 'node:tls';
import type { HomeAnswer, HomeHost } from '@app/ipc/home-link-contract.type';
import { ANSWER_MAX_BYTES, ANSWER_TIMEOUT_MS, HEAD_END, HOME_PATH, STATUS_LINE } from './home-link.constants';
import { shakeHands } from './shake-hands';

const requestTo = ({ host, port }: HomeHost): string =>
  [`GET ${HOME_PATH} HTTP/1.1`, `Host: ${host}:${port}`, 'Accept: application/json', 'Connection: close', '', ''].join('\r\n');

const readAll = (socket: TLSSocket): Promise<string> => new Promise((resolve) => {
  const parts: Buffer[] = [];
  let size = 0;
  const end = (): void => {
    socket.destroy();
    resolve(Buffer.concat(parts).toString('utf8'));
  };
  socket.on('data', (part: Buffer) => {
    size += part.length;
    if (size > ANSWER_MAX_BYTES) end();
    else parts.push(part);
  });
  socket.once('close', end);
  socket.setTimeout(ANSWER_TIMEOUT_MS, end);
});

const askHome = async (host: HomeHost): Promise<HomeAnswer> => {
  const shaken = await shakeHands(host);
  if ('reason' in shaken) return { kind: shaken.reason };
  const { socket, seen } = shaken;
  const answer = readAll(socket);
  socket.write(requestTo(host));
  const text = await answer;
  const head = text.indexOf(HEAD_END);
  return {
    kind: 'answer',
    ...seen,
    status: Number(STATUS_LINE.exec(text)?.[1] ?? 0),
    body: head < 0 ? '' : text.slice(head + HEAD_END.length),
  };
};

export { askHome };
