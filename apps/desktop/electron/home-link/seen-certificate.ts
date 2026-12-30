/* @layer electron-main @kind logic */
import { createHash } from 'node:crypto';
import type { TLSSocket } from 'node:tls';
import type { SeenCertificate } from './home-link.type';

const seenCertificate = (socket: TLSSocket, now = Date.now()): SeenCertificate => {
  const { raw, valid_from: from, valid_to: until } = socket.getPeerCertificate();
  return {
    fingerprint: createHash('sha256').update(raw).digest('hex'),
    isInDate: Date.parse(from) <= now && now <= Date.parse(until),
  };
};

export { seenCertificate };
