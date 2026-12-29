/* @layer shared-game @kind logic */
import type { ReceiptLine } from '@rotp/game-core';
import type { ShopPrice } from '../../world/shops/shop-price.type';
import { pondDemandLinesOf } from '../pond-demand-lines';
import type { ReceiptVoice } from '../receipt-voice';

/** The words of a pond for a visitor who cannot pay name what is missing and nothing of the pond. */
const minigameRefusalLine = (price: ShopPrice, voice: ReceiptVoice): ReceiptLine => pondDemandLinesOf(price, 'wish', voice).refuse;

export { minigameRefusalLine };
