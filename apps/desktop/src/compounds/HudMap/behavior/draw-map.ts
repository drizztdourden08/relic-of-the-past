/* @layer renderer-hud @kind logic */
import { CELL_PIXELS, DOOR_CELLS, DOOR_OF_SIGN, HERO_SIZE, PAD_CELLS, SCREEN_CELLS, SIGN_BOX } from '../HudMap.constants';
import { drawDoorway } from './draw-doorway';
import { drawGrid } from './draw-grid';
import { drawMark } from './draw-mark';
import { drawSign } from './draw-sign';
import { keptPiece } from './kept-piece';
import { HERO_GLOW, HERO_PATH, MARK_SIZES } from './mark-paths.constants';
import type { HudMapProps, MapPiece, MapPose, MapSight } from '../HudMap.type';

type Drawing = Pick<HudMapProps, 'view' | 'look' | 'sign'> & {
  ctx: CanvasRenderingContext2D;
  sight: MapSight;
  size: { w: number; h: number };
};

const inSight = ({ x, y }: MapPiece, { sight, size }: Drawing): boolean => {
  const reach = Math.hypot(size.w, size.h) / 2 / sight.scale + SCREEN_CELLS * 0.75;
  const middle = SCREEN_CELLS / 2;
  return Math.abs(x + middle - sight.x) < reach && Math.abs(y + middle - sight.y) < reach;
};

const drawPieces = (drawing: Drawing): void => {
  const { ctx, sight, view, look, sign } = drawing;
  const pieces = view.pieces.filter((piece) => inSight(piece, drawing)).map((piece) => ({ piece, art: keptPiece(piece, look) }));
  const place = (art: HTMLCanvasElement, { x, y }: MapPiece): void => {
    ctx.drawImage(art, x - PAD_CELLS, y - PAD_CELLS, art.width / CELL_PIXELS, art.height / CELL_PIXELS);
  };
  ctx.save();
  ctx.rotate((sight.turn * Math.PI) / 180);
  ctx.scale(sight.scale, sight.scale);
  ctx.translate(-sight.x, -sight.y);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  if (look.grid !== null && view.box) drawGrid(ctx, { box: view.box, sight, size: drawing.size, color: look.grid });
  pieces.forEach(({ piece, art }) => { if (art.edge) place(art.edge, piece); });
  pieces.forEach(({ piece, art }) => place(art.floor, piece));
  const door = Math.max(DOOR_CELLS, (sign * DOOR_OF_SIGN) / sight.scale);
  view.doors.forEach((doorway) => {
    ctx.save();
    ctx.translate(doorway.x, doorway.y);
    if (doorway.along === 'y') ctx.rotate(Math.PI / 2);
    ctx.scale(door, door);
    drawDoorway(ctx, doorway, look);
    ctx.restore();
  });
  ctx.restore();
};

const atPoint = ({ ctx, sight }: Drawing, { x, y }: { x: number; y: number }, scale: number, draw: () => void): void => {
  const turn = (sight.turn * Math.PI) / 180;
  const [dx, dy] = [(x - sight.x) * sight.scale, (y - sight.y) * sight.scale];
  ctx.save();
  ctx.translate(dx * Math.cos(turn) - dy * Math.sin(turn), dx * Math.sin(turn) + dy * Math.cos(turn));
  ctx.scale(scale, scale);
  draw();
  ctx.restore();
};

const drawHero = (drawing: Drawing, pose: MapPose): void => {
  const { ctx, look, sign, sight } = drawing;
  atPoint(drawing, pose, (sign / SIGN_BOX) * (look.grid === null ? 1 : HERO_SIZE), () => {
    ctx.fillStyle = look.hero;
    ctx.globalAlpha = 0.25;
    ctx.beginPath();
    ctx.arc(0, 0, HERO_GLOW, 0, 2 * Math.PI);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.rotate(((pose.turn + sight.turn) * Math.PI) / 180);
    drawMark(ctx, [HERO_PATH], { mark: look.hero, edge: look.markEdge });
  });
};

const drawMap = (drawing: Drawing, pose: MapPose | null): void => {
  const { ctx, size, view, look, sign } = drawing;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, size.w, size.h);
  ctx.translate(size.w / 2, size.h / 2);
  drawPieces(drawing);
  view.marks.forEach((mark) => atPoint(drawing, mark, (sign / SIGN_BOX) * (MARK_SIZES[mark.kind] ?? 1), () => {
    drawSign(ctx, mark.kind, look, sign / SIGN_BOX);
  }));
  if (pose) drawHero(drawing, pose);
};

export { drawMap };
