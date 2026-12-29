/* @layer shared-game @kind data */
import type { GuideTexts } from './guide-texts.type';

const ITALIAN_GUIDES: GuideTexts = {
  maidenGoOn: [
    ['Grazie a te sfuggo agli artigli dei mostri malvagi. Ti ringrazio.'],
    ['Ganon da solo non poteva spezzare il sigillo dei saggi. Così usò il mago Agahnim.'],
    ['Con i nostri poteri incrinò il sigillo, poi ci rinchiuse in questi cristalli.'],
    ['Ma Ganon non si aspettava che tu arrivassi fin qui. Vai avanti e non arrenderti. Fai presto.'],
  ],
  maidenTower: [
    ['Grazie di essere venuto fin qui a salvarmi. Lo sapevo: sei l\'Eroe della leggenda.'],
    ['Ganon aspetta nella sua torre. Vuole attraversare il varco tra i due mondi.'],
    ['Se entra nel Mondo della Luce, nessuno potrà fermarlo. In questo mondo puoi ancora trovarlo.'],
    ['Fai ciò che chiede la barriera e vai in questo luogo: {tower}. La spezzeremo con il nostro potere.'],
  ],
  sageTest: [
    ['Bene. Come prova, puoi portarmi questo: {pendant}? Si trova in questo luogo: {dungeon}.'],
    ['Se lo porti qui, ti racconterò di più sulla leggenda e ti darò qualcosa in cambio.'],
    ['Ora mettiti in cammino.'],
  ],
  sageTestAnywhere: [
    ['Bene. Come prova, puoi trovare questo e portarmelo: {pendant}?'],
    ['Allora ti racconterò di più sulla leggenda e ti darò qualcosa in cambio.'],
  ],
  sageTestPalace: [
    ['Bene. Come prova, puoi sconfiggere il male in questo luogo: {dungeon}?'],
    ['Allora ti racconterò di più sulla leggenda e ti darò qualcosa in cambio.'],
  ],
  sageThanks: [
    ['Oh. Hai sconfitto il male in questo luogo: {dungeon}. Ora ti racconterò di più sulla leggenda.'],
    ['Tempo fa i Cavalieri di Hyrule proteggevano la famiglia reale e custodivano i Ciondoli.'],
    ['Quasi tutti caddero nella grande guerra. Tra i loro discendenti deve apparire un Eroe.'],
    ['Capisco. Ti credo. Vai a cercare i Ciondoli. E porta questo con te.'],
  ],
  sageDarkWorld: [
    ['Sono io, Sahasrahla. Ti parlo attraverso il vuoto con la telepatia.'],
    ['Questo luogo era la Terra d\'Oro, ma un potere malvagio l\'ha reso il Mondo delle Tenebre.'],
    ['Per salvare il Mondo della Luce, riprendi il Potere d\'Oro e libera le sette fanciulle.'],
    ['Sono in sotterranei pieni di mostri e trappole. Cercale in tutti e due i mondi.'],
    ['Posso contare solo su di te. Ti prego, esaudisci il desiderio di un vecchio.'],
  ],
  sagePearl: [
    ['Ma sento che sei indifeso. Prima di andare avanti, trova questo: {item}.'],
    ['Ti protegge dalla magia del Mondo delle Tenebre, così manterrai il tuo aspetto.'],
  ],
  sageCave: [['C\'è qualcosa di nascosto in questo luogo: {place}. Vai a prenderlo.']],
  tileTreasure: [
    ['Sono io, Sahasrahla. Quando tocchi queste lastre posso parlarti con la telepatia.'],
    ['Un indizio: in questo palazzo ci sono tesori nascosti. Cercali tutti.'],
  ],
  tilePearl: [
    ['Sono io, Sahasrahla l\'anziano. Hai questo: {item}? Se no, continua a cercare.'],
    ['Chi lo porta mantiene il suo aspetto nel Mondo delle Tenebre. Non dimenticarlo.'],
  ],
  tileZelda: [['Mi senti? Sono io, Zelda. So che fai del tuo meglio, ma ti prego, fai presto...']],
};

export { ITALIAN_GUIDES };
