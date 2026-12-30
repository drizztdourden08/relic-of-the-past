/* @layer renderer-other @kind constants */
import { registerPlugin } from '@capacitor/core';
import type { HomeSocketPlugin } from './home-socket-plugin.type';

const HOME_SOCKET = registerPlugin<HomeSocketPlugin>('HomeSocket');

export { HOME_SOCKET };
