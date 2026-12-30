/* @layer electron-main @kind types */
import type { TLSSocket } from 'node:tls';
import type { SocketTransport } from '@drizztdourden08/archipelia-lobby-protocol/node';
import type { HomeEnd, HomeSocketEvent } from '@app/ipc/home-link-contract.type';

interface SeenCertificate {
  fingerprint: string;
  isInDate: boolean;
}

type Handshake = { socket: TLSSocket; seen: SeenCertificate } | { reason: Extract<HomeEnd, 'no-tls' | 'silent'> };

interface HomeSocketEntry {
  isClosing: boolean;
  transport: SocketTransport | null;
}

type HomeSocketPush = (event: HomeSocketEvent) => void;

export type { Handshake, HomeSocketEntry, HomeSocketPush, SeenCertificate };
