/* @layer bridge-wasm @kind logic */
import type { Mover } from '../season-movers';
import { BODY, CURL, FASTEST, OVERHEAD, PUFF, SLOWEST, WAKE } from './season-air.constants';
import type { Air, Offset } from './season-air.type';

const strengthAt = ({ weight, height }: Mover, speed: number, z: number): number => {
  const over = Math.max(0, z - height - OVERHEAD.free);
  return speed * (BODY.light + weight * BODY.perWeight) * Math.exp(-over * over / OVERHEAD.soft);
};

const addWake = (air: Air, mover: Mover, { across, down, square }: Offset, { z, who, picture }: { z: number; who: number; picture: number }): void => {
  const speed = Math.hypot(mover.across, mover.down);
  if (speed < SLOWEST) return;
  const wayX = mover.across / speed, wayY = mover.down / speed, along = across * wayX + down * wayY, side = down * wayX - across * wayY;
  const round = mover.halfWidth * BODY.share + BODY.more + Math.min(FASTEST, speed) * BODY.perSpeed, strength = strengthAt(mover, speed, z);
  const near = Math.max(square, round * round * BODY.nearest), nose = round * round * BODY.nose / (near * near) * strength;
  const ahead = (along * along - side * side) * nose, aside = 2 * along * side * nose;
  air.x += ahead * wayX - aside * wayY;
  air.y += ahead * wayY + aside * wayX;
  if (along >= round * WAKE.from) return;
  const back = -along, width = round * WAKE.width + back * WAKE.widens, length = WAKE.length + speed * WAKE.perSpeed;
  const wake = Math.exp(-side * side / (width * width)) * Math.exp(-Math.max(0, back) / length) * strength;
  const curl = Math.sin(back * CURL.along - picture * CURL.perPicture * Math.min(CURL.quickest, speed) + (side > 0 ? 0 : CURL.otherSide)) * wake * WAKE.curl;
  const inward = curl - side / width * wake * WAKE.inward;
  air.x += wayX * wake * WAKE.pull - wayY * inward;
  air.y += wayY * wake * WAKE.pull + wayX * inward;
  air.up += wake * wake * WAKE.lift * (PUFF.base + PUFF.swing * Math.sin(back * PUFF.along + who));
};

export { addWake };
