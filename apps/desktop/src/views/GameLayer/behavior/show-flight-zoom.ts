/* @layer renderer-components @kind logic */
import { flightZoom } from '@rotp/game-core';
import { FLIGHT } from './show-flight-zoom.constants';

const showFlightZoom = (canvas: HTMLCanvasElement): void => {
  const layer = canvas.closest<HTMLElement>(FLIGHT.layer), zoom = flightZoom(), shown = zoom === null ? '' : String(zoom);
  if (!layer || layer.style.getPropertyValue('--flight-zoom') === shown) return;
  layer.toggleAttribute(FLIGHT.mark, zoom !== null);
  if (zoom === null) {
    layer.style.removeProperty('--flight-zoom');
    layer.style.removeProperty('--flight-cut');
    return;
  }
  layer.style.setProperty('--flight-zoom', shown);
  layer.style.setProperty('--flight-cut', `${50 - 50 / zoom}%`);
};

export { showFlightZoom };
