/* @layer renderer-lib @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { HomeProblem } from './home-link.type';

const HOME_VERSION = 1;

const HOME_CONTEXT = 'archipelia-home/1';

const ROOM_PATH = '/archipelia/room/';

const CODE_ROUNDS = 1_000_000;

const KEY_BITS = 256;

const SALT_HEX = /^[0-9a-f]{32}$/;

const PROOF_HEX = /^[0-9a-f]{64}$/;

const PROOFS_MAX = 64;

const PLAIN_URL = /^ws:\/\//i;

const OWN_COMPUTER = /^(localhost|127(\.\d{1,3}){3}|\[::1\])$/i;

const HTTP_OK = 200;

const NO_LINE_CODE = 1006;

const PROBLEM_TEXTS: Readonly<Record<HomeProblem, Message>> = {
  'not-host': msg('home-link:not-host'),
  expired: msg('home-link:expired'),
  'old-host': msg('home-link:old-host'),
  'no-code': msg('home-link:no-code'),
  'plain-room': msg('home-link:plain-room'),
};

export {
  CODE_ROUNDS, HOME_CONTEXT, HOME_VERSION, HTTP_OK, KEY_BITS, NO_LINE_CODE, OWN_COMPUTER, PLAIN_URL, PROBLEM_TEXTS, PROOF_HEX, PROOFS_MAX, ROOM_PATH, SALT_HEX,
};
