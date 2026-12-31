/* @layer electron-main @kind logic */
import { protocol } from 'electron';
import { MOD_BOX_SCHEME } from '@app/mods/box/box-scheme.constants';
import boxPage from '../../public/mod-box/index.html?raw';

const registerModBoxProtocol = (): void => {
  protocol.handle(MOD_BOX_SCHEME, () => new Response(boxPage, { headers: { 'content-type': 'text/html; charset=utf-8' } }));
};

export { registerModBoxProtocol };
