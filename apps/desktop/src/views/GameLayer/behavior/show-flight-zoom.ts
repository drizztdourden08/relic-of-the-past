/* @layer renderer-components @kind logic */
import { flightZoom } from '@rotp/game-core';
import { FLIGHT } from './show-flight-zoom.constants';

const showFlightZoom = (canvas: HTMLCanvasElement): void => {
  const layer = canvas.closest<HTMLElement>(FLIGHT.layer), zoom = flightZoom(), shown = zoom === null ? '' : String(zoom);
  if (!layer || layer.style.getPropertyValue(FLIGHT.zoom) === shown) return;
  layer.toggleAttribute(FLIGHT.mark, zoom !== null);
  if (zoom === null) {
    layer.style.removeProperty(FLIGHT.zoom);
    layer.style.removeProperty(FLIGHT.cut);
    return;
  }
  layer.style.setProperty(FLIGHT.zoom, shown);
  layer.style.setProperty(FLIGHT.cut, `${50 - 50 / zoom}%`);
};

export { showFlightZoom };
