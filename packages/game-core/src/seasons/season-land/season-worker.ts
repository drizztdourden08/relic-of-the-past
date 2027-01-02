/* @layer bridge-wasm @kind logic */
import { answerSeasonOrders } from './answer-season-orders';
import { landMoves } from './land-moves';
import { makeSeasonLand } from './make-season-land';

answerSeasonOrders(makeSeasonLand, landMoves);
