/* @layer packages @kind logic */
import { BUILD_CAPABILITY, IDENTITY_CAPABILITY, PLAY_PROTOCOL_VERSION, PROTOCOL_NAME, RACE_CAPABILITY } from '@drizztdourden08/archipelia-lobby-protocol';
import type { PlayHello } from '@drizztdourden08/archipelia-lobby-protocol';
import type { StandInCtx } from './stand-in.type';

const helloOf = ({ config, deps, seq }: StandInCtx): PlayHello => ({
  type: 'hello',
  seq,
  protocol: { name: PROTOCOL_NAME, versions: [PLAY_PROTOCOL_VERSION] },
  lobby: config.lobby,
  resume: config.token ?? null,
  client: config.client,
  player: { displayName: config.displayName },
  game: config.game,
  buildCode: config.buildCode,
  capabilities: [
    RACE_CAPABILITY,
    ...(deps.identity === undefined ? [] : [IDENTITY_CAPABILITY]),
    ...(deps.answerBuild === undefined ? [] : [BUILD_CAPABILITY]),
  ],
  ...(config.hostToken === undefined ? {} : { host: config.hostToken }),
  ...(deps.identity === undefined ? {} : { identity: { alg: 'ed25519', publicKey: deps.identity.publicKey } }),
});

export { helloOf };
