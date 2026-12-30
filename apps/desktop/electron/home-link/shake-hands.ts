/* @layer electron-main @kind logic */
import { isIP } from 'node:net';
import { connect } from 'node:tls';
import type { HomeHost } from '@app/ipc/home-link-contract.type';
import { ANSWER_TIMEOUT_MS } from './home-link.constants';
import type { Handshake } from './home-link.type';
import { seenCertificate } from './seen-certificate';

const shakeHands = ({ host, port }: HomeHost): Promise<Handshake> => new Promise((resolve) => {
  let isReached = false;
  const socket = connect({ host, port, rejectUnauthorized: false, ...(isIP(host) === 0 ? { servername: host } : {}) });
  const fail = (): void => {
    socket.destroy();
    resolve({ reason: isReached ? 'no-tls' : 'silent' });
  };
  socket.on('error', fail);
  socket.once('close', fail);
  socket.setTimeout(ANSWER_TIMEOUT_MS, fail);
  socket.once('connect', () => { isReached = true; });
  socket.once('secureConnect', () => {
    socket.setTimeout(0);
    socket.off('close', fail);
    resolve({ socket, seen: seenCertificate(socket) });
  });
});

export { shakeHands };
