/* @layer renderer-lib @kind types */
import type { HomeEnd, HomeHost } from '@app/ipc/home-link-contract.type';

interface HomeTarget extends HomeHost {
  isOwnComputer: boolean;
}

interface HomePlace {
  server: string;
  code: string;
}

type PlaceReader = () => Promise<HomePlace | null>;

type HomeProblem = 'not-host' | 'expired' | 'old-host' | 'no-code' | 'plain-room';

type HomeProof = { ok: true; fingerprint: string } | { ok: false; reason: Exclude<HomeProblem, 'plain-room'> | 'silent' };

interface ProvenLineInput {
  host: HomeHost;
  code: string | null;
  path: string;
}

interface Line {
  send: (text: string) => void;
  close: () => void;
}

interface LineEvents {
  message: (text: string) => void;
  close: (code: number) => void;
}

type LineResult = { line: Line } | { reason: HomeEnd };

type LineOpener = (events: LineEvents) => Promise<Line | null>;

interface HomeProofs {
  salt: Uint8Array<ArrayBuffer>;
  proofs: string[];
}

export type { HomePlace, HomeProblem, HomeProof, HomeProofs, HomeTarget, Line, LineEvents, LineOpener, LineResult, PlaceReader, ProvenLineInput };
