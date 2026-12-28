/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { FactsPanelFact } from '@drizztdourden08/tessera/composites';
import type { ArchipeliaMembership } from '@drizztdourden08/brock-randomizer/renderer';

const buildLobbyFacts = (membership: ArchipeliaMembership, slotName: string, t: I18n['t'], streaming: boolean): FactsPanelFact[] => {
  const { server, lobbyName, lobby, ap } = membership;
  const shown = (value: string): string => (streaming && value !== '' ? t('views-game-layer:streamer.hidden') : value);
  return [
    { label: t('data-manager:profile-detail.lobby.server'), value: shown(server), mono: true },
    { label: t('data-manager:profile-detail.lobby.lobby'), value: shown(lobbyName) },
    ...(lobby.code === undefined ? [] : [{ label: t('data-manager:profile-detail.lobby.code'), value: shown(lobby.code), mono: true, copyable: !streaming }]),
    { label: t('data-manager:profile-detail.lobby.archipelago'), value: ap, mono: true },
    { label: t('data-manager:profile-detail.lobby.slot'), value: shown(slotName) },
  ];
};

export { buildLobbyFacts };
