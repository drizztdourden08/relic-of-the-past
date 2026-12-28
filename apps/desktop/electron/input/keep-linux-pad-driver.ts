/* @layer electron-main @kind logic */
import { SDL_USER_CHOICE_ENV, SDL_XBOX_DRIVER_ENV, SDL_XBOX_DRIVER_OFF } from './linux-pad-driver.constants';

const keepLinuxPadDriver = (platform: NodeJS.Platform, env: NodeJS.ProcessEnv): void => {
  if (platform !== 'linux') return;
  if (SDL_USER_CHOICE_ENV.some((name) => env[name] !== undefined)) return;
  env[SDL_XBOX_DRIVER_ENV] = SDL_XBOX_DRIVER_OFF;
};

export { keepLinuxPadDriver };
