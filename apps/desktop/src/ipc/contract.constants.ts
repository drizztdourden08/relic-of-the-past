/* @layer renderer-app @kind constants */
import { defineChannels, event, invoke } from '@drizztdourden08/brock-core';
import type { EventContract as RotpEvent, InvokeContract as RotpInvoke } from '@app/ipc';

const APP_CHANNELS = defineChannels({
  readMsulFile: invoke<RotpInvoke['msu:readMsulFile']>()('msu:readMsulFile'),
  analyzeMsuOptimize: invoke<RotpInvoke['msu:optimize:analyze']>()('msu:optimize:analyze'),
  runMsuOptimize: invoke<RotpInvoke['msu:optimize:run']>()('msu:optimize:run'),
  probeAudioFile: invoke<RotpInvoke['ffmpeg:probeAudio']>()('ffmpeg:probeAudio'),
  loadRecommendations: invoke<RotpInvoke['recommendations:load']>()('recommendations:load'),
  applyRecommendationPass: invoke<RotpInvoke['recommendations:applyPass']>()('recommendations:applyPass'),
  decideRecommendation: invoke<RotpInvoke['recommendations:decide']>()('recommendations:decide'),
  appendPerformanceLog: invoke<RotpInvoke['performance:append']>()('performance:append'),
  openPerformanceLogFolder: invoke<RotpInvoke['performance:openFolder']>()('performance:openFolder'),
  appendEventLog: invoke<RotpInvoke['eventLog:append']>()('eventLog:append'),
  getTestArgs: invoke<RotpInvoke['test:getArgs']>()('test:getArgs'),
  getDumpLayersSlot: invoke<RotpInvoke['debug:getDumpLayersSlot']>()('debug:getDumpLayersSlot'),
  getHoverTile: invoke<RotpInvoke['debug:getHoverTile']>()('debug:getHoverTile'),
  writeDumpLayers: invoke<RotpInvoke['debug:dumpLayers']>()('debug:dumpLayers'),
  getDumpNavSlot: invoke<RotpInvoke['debug:getDumpNavSlot']>()('debug:getDumpNavSlot'),
  writeDumpNav: invoke<RotpInvoke['debug:dumpNav']>()('debug:dumpNav'),
  getSimRunConfig: invoke<RotpInvoke['debug:getSimRunConfig']>()('debug:getSimRunConfig'),
  writeSimRun: invoke<RotpInvoke['debug:writeSimRun']>()('debug:writeSimRun'),
  appendSimLog: invoke<RotpInvoke['sim:appendLog']>()('sim:appendLog'),
  openSimLog: invoke<RotpInvoke['sim:openLog']>()('sim:openLog'),
  finalizeDebugCaptureSession: invoke<RotpInvoke['debug-capture:finalizeSession']>()('debug-capture:finalizeSession'),
  listDebugCaptureSessions: invoke<RotpInvoke['debug-capture:listSessions']>()('debug-capture:listSessions'),
  deleteDebugCaptureSession: invoke<RotpInvoke['debug-capture:deleteSession']>()('debug-capture:deleteSession'),
  hubSignOut: invoke<RotpInvoke['hub:signOut']>()('hub:signOut'),
  hubMe: invoke<RotpInvoke['hub:me']>()('hub:me'),
  submitSanctuaryReport: invoke<RotpInvoke['sanctuary:submitReport']>()('sanctuary:submitReport'),
  storeDuplicate: invoke<RotpInvoke['store:duplicate']>()('store:duplicate'),
  packReviews: invoke<RotpInvoke['store:packReviews']>()('store:packReviews'),
  startLanDiscovery: invoke<RotpInvoke['lan:discovery:start']>()('lan:discovery:start'),
  stopLanDiscovery: invoke<RotpInvoke['lan:discovery:stop']>()('lan:discovery:stop'),
  getFirewallStatus: invoke<RotpInvoke['lan:firewall:status']>()('lan:firewall:status'),
  allowFirewall: invoke<RotpInvoke['lan:firewall:allow']>()('lan:firewall:allow'),
  takeFailedDocuments: invoke<RotpInvoke['documents:takeFailed']>()('documents:takeFailed'),
  takeOpenedMods: invoke<RotpInvoke['documents:takeOpenedMods']>()('documents:takeOpenedMods'),
  fetchForMod: invoke<RotpInvoke['mods:fetch']>()('mods:fetch'),
  openInBxel: invoke<RotpInvoke['bxel:open']>()('bxel:open'),
  stopBxel: invoke<RotpInvoke['bxel:stop']>()('bxel:stop'),
  capturePlayView: invoke<RotpInvoke['playView:capture']>()('playView:capture'),
  getProgramBuild: invoke<RotpInvoke['build:program']>()('build:program'),
  checkBuild: invoke<RotpInvoke['build:check']>()('build:check'),
  getRacePublicKey: invoke<RotpInvoke['race:publicKey']>()('race:publicKey'),
  signForRace: invoke<RotpInvoke['race:sign']>()('race:sign'),
  readRacePlace: invoke<RotpInvoke['race:readPlace']>()('race:readPlace'),
  keepRacePlace: invoke<RotpInvoke['race:keepPlace']>()('race:keepPlace'),
  forgetRaceKeys: invoke<RotpInvoke['race:forget']>()('race:forget'),
  askHomeHost: invoke<RotpInvoke['homeLink:ask']>()('homeLink:ask'),
  openHomeSocket: invoke<RotpInvoke['homeLink:open']>()('homeLink:open'),
  sendHomeSocket: invoke<RotpInvoke['homeLink:send']>()('homeLink:send'),
  closeHomeSocket: invoke<RotpInvoke['homeLink:close']>()('homeLink:close'),
  onMsuOptimizeProgress: event<RotpEvent['msu:optimize:progress']>()('msu:optimize:progress'),
  onAssetsMarked: event<RotpEvent['assets:marked']>()('assets:marked'),
  onLanSighting: event<RotpEvent['lan:sighting']>()('lan:sighting'),
  onHomeSocket: event<RotpEvent['homeLink:event']>()('homeLink:event'),
  onDocumentFailed: event<RotpEvent['documents:failed']>()('documents:failed'),
  onModOpened: event<RotpEvent['documents:modOpened']>()('documents:modOpened'),
  onBxelSaved: event<RotpEvent['bxel:saved']>()('bxel:saved'),
});

const APP_INVOKE_MAP = APP_CHANNELS.maps.invoke;

const APP_SEND_MAP = APP_CHANNELS.maps.send;

const APP_EVENT_MAP = APP_CHANNELS.maps.events;

export { APP_CHANNELS, APP_INVOKE_MAP, APP_SEND_MAP, APP_EVENT_MAP };
