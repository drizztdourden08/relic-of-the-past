/* @layer shared-game @kind constants */
import type { ReceiptVoice } from '../receipt-voice';
import type { GoalPhrases } from './goal-lines.type';

const GOAL_PHRASES: Readonly<Record<ReceiptVoice['language'], GoalPhrases>> = {
  en: {
    all: [['Hear what this world asks of you: {goal}.']],
    some: [['Hear what this world asks of you. Any {count} of these will do: {goal}.']],
    handIn: [['You have done all that was asked of you. The golden power is yours. Close your eyes...']],
    atSage: [['When it is done, go to Sahasrahla.']],
    names: { pieces: 'Triforce Pieces', crystals: 'Crystals', pendants: 'Pendants', bosses: 'bosses', pedestal: 'the pedestal in the woods', ganon: 'Ganon' },
  },
  de: {
    all: [['Höre, was diese Welt von dir verlangt: {goal}.']],
    some: [['Höre, was diese Welt von dir verlangt. Davon genügen {count}: {goal}.']],
    handIn: [['Du hast alles getan, was verlangt war. Die goldene Macht ist dein. Schließ die Augen...']],
    atSage: [['Wenn es getan ist, geh zu Sahasrahla.']],
    names: { pieces: 'Triforce-Stücke', crystals: 'Kristalle', pendants: 'Amulette', bosses: 'Bosse', pedestal: 'der Sockel im Wald', ganon: 'Ganon' },
  },
  fr: {
    all: [['Écoute ce que ce monde te demande : {goal}.']],
    some: [['Écoute ce que ce monde te demande. Il en suffit de {count} : {goal}.']],
    handIn: [['Tu as fait tout ce qui était demandé. Le pouvoir doré est à toi. Ferme les yeux...']],
    atSage: [['Quand ce sera fait, va voir Sahasrahla.']],
    names: { pieces: 'fragments de Triforce', crystals: 'cristaux', pendants: 'pendentifs', bosses: 'boss', pedestal: 'le piédestal de la forêt', ganon: 'Ganon' },
  },
  es: {
    all: [['Oye lo que este mundo te pide: {goal}.']],
    some: [['Oye lo que este mundo te pide. Bastan {count} de estas cosas: {goal}.']],
    handIn: [['Has hecho todo lo que se te pidió. El poder dorado es tuyo. Cierra los ojos...']],
    atSage: [['Cuando esté hecho, ve a ver a Sahasrahla.']],
    names: { pieces: 'fragmentos de Trifuerza', crystals: 'cristales', pendants: 'colgantes', bosses: 'jefes', pedestal: 'el pedestal del bosque', ganon: 'Ganon' },
  },
  it: {
    all: [['Ascolta cosa ti chiede questo mondo: {goal}.']],
    some: [['Ascolta cosa ti chiede questo mondo. Ne bastano {count}: {goal}.']],
    handIn: [['Hai fatto tutto ciò che era richiesto. Il potere dorato è tuo. Chiudi gli occhi...']],
    atSage: [['Quando sarà fatto, va da Sahasrahla.']],
    names: { pieces: 'frammenti di Triforza', crystals: 'cristalli', pendants: 'pendenti', bosses: 'boss', pedestal: 'il piedistallo nel bosco', ganon: 'Ganon' },
  },
  nl: {
    all: [['Hoor wat deze wereld van je vraagt: {goal}.']],
    some: [['Hoor wat deze wereld van je vraagt. {count} hiervan is genoeg: {goal}.']],
    handIn: [['Je hebt alles gedaan wat gevraagd was. De gouden kracht is van jou. Sluit je ogen...']],
    atSage: [['Als het gedaan is, ga dan naar Sahasrahla.']],
    names: { pieces: 'Triforce-stukken', crystals: 'kristallen', pendants: 'hangers', bosses: 'bazen', pedestal: 'de sokkel in het bos', ganon: 'Ganon' },
  },
  pl: {
    all: [['Posłuchaj, czego chce od ciebie ten świat: {goal}.']],
    some: [['Posłuchaj, czego chce od ciebie ten świat. Wystarczy {count} z tego: {goal}.']],
    handIn: [['Zrobiłeś wszystko, o co proszono. Złota moc jest twoja. Zamknij oczy...']],
    atSage: [['Gdy to zrobisz, idź do Sahasrahli.']],
    names: { pieces: 'kawałki Triforce', crystals: 'kryształy', pendants: 'wisiory', bosses: 'bossowie', pedestal: 'piedestał w lesie', ganon: 'Ganon' },
  },
  pt: {
    all: [['Ouça o que este mundo pede de você: {goal}.']],
    some: [['Ouça o que este mundo pede de você. Bastam {count} destas coisas: {goal}.']],
    handIn: [['Você fez tudo o que foi pedido. O poder dourado é seu. Feche os olhos...']],
    atSage: [['Quando terminar, vá até Sahasrahla.']],
    names: { pieces: 'fragmentos da Triforce', crystals: 'cristais', pendants: 'pingentes', bosses: 'chefes', pedestal: 'o pedestal da floresta', ganon: 'Ganon' },
  },
  sv: {
    all: [['Hör vad den här världen ber dig om: {goal}.']],
    some: [['Hör vad den här världen ber dig om. Det räcker med {count} av dem: {goal}.']],
    handIn: [['Du har gjort allt som begärdes. Den gyllene kraften är din. Slut ögonen...']],
    atSage: [['När det är gjort, gå till Sahasrahla.']],
    names: { pieces: 'Triforce-bitar', crystals: 'kristaller', pendants: 'hängen', bosses: 'bossar', pedestal: 'piedestalen i skogen', ganon: 'Ganon' },
  },
  ja: {
    all: [['この せかいが もとめるのは: {goal}。']],
    some: [['この せかいが もとめるのは つぎの うち {count}つ: {goal}。']],
    handIn: [['もとめられた ことを すべて はたしたな。 おうごんの ちからは そなたの もの。 めを とじよ...']],
    atSage: [['はたしたら サハスラーラの ところへ いきなさい。']],
    names: { pieces: 'トライフォースの かけら', crystals: 'クリスタル', pendants: 'もんしょう', bosses: 'ボス', pedestal: 'もりの だいざ', ganon: 'ガノン' },
  },
};

export { GOAL_PHRASES };
