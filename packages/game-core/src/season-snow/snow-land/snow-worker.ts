/* @layer bridge-wasm @kind logic */
import { answerSeasonOrders } from '../../seasons/season-land/answer-season-orders';
import { makeSnowLand } from './make-snow-land';

answerSeasonOrders(makeSnowLand, ({ hold, look }) => [hold.buffer, look.buffer]);
