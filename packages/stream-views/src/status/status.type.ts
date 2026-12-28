/* @layer shared-types @kind types */
import type { RouteId } from '../route/route.type';

type ServerFault = 'port-in-use' | 'server-stopped';

type RouteStatus =
  | { state: 'off' }
  | { state: 'ready' }
  | { state: 'watched'; watchers: number }
  | { state: 'error'; reason: ServerFault };

type ListenRefusal = 'port-in-use' | 'not-allowed' | 'address-gone' | 'failed';

interface StreamAddress {
  address: string;
  interface: string;
  origin: string;
  listening: boolean;
  refused: ListenRefusal | null;
}

interface NetworkStatus { on: boolean; addresses: readonly StreamAddress[] }

interface SoundReport { underruns: number; bufferedMs: number; driftPpm: number; delayMs: number | null }

interface StreamClient {
  id: number;
  from: 'this-computer' | 'network';
  address: string;
  path: string;
  framesPerSecond: number;
  megabitsPerSecond: number;
  sound: SoundReport | null;
}

interface ServerStatus {
  running: boolean;
  address: string | null;
  fault: ServerFault | null;
  routes: Record<RouteId, RouteStatus>;
  network: NetworkStatus;
  clients: readonly StreamClient[];
}

export type { ListenRefusal, NetworkStatus, RouteStatus, ServerFault, ServerStatus, SoundReport, StreamAddress, StreamClient };
