/* @layer shared-game @kind verbatim @source the words of the people who give an item in a seed, shown in the game's text box */
import type { GiverTexts } from './giver-texts.type';

const ITALIAN_GIVERS: GiverTexts = {
  uncle: [
    ['Ahh... Non volevo coinvolgerti... Ti avevo detto di restare a casa...'],
    ['Prendi questo e ascolta: {item}.', '{item}. Prendi e ascolta.'],
    ['La spada può concentrare la forza: trattieni il colpo e poi lascialo andare.'],
    ['Puoi farcela! Salva la Principessa... Zelda è la tua... ...'],
  ],
  zoraGreets: {
    ask: ['Uah ha ha! Che cosa vuoi, piccoletto? Hai qualcosa da chiedermi?'],
    prompt: ['Che cosa vuoi?'],
    yes: 'Che cosa vendi?',
    no: 'Passavo di qui',
  },
  zoraPrice: {
    ask: ['Uah ha ha! Qui niente è gratis. Per {price} Rupie: {item}.', 'Per {price} Rupie: {item}.'],
    prompt: ['Che cosa fai?'],
    yes: 'Paga {price} Rupie',
    no: 'Lascia stare',
  },
  zoraFree: {
    ask: ['Uah ha ha! Oggi non chiedo nulla per questo: {item}.', 'Questo è gratis: {item}.'],
    prompt: ['Che cosa fai?'],
    yes: 'Accetta',
    no: 'Lascia stare',
  },
  zoraSells: [
    ['Uah ha ha! Ecco qui: {item}. E insieme hai un regalo.', 'Ecco qui: {item}.'],
    ['Puoi usare le vie d\'acqua magiche. Collegano laghi e fiumi.'],
    ['Se vedi un vortice, tuffati. Chissà dove tornerai a galla!'],
  ],
  sickKid: [
    ['Non posso uscire perché sono malato... Coff coff...'],
    ['Dicono che il raffreddore venga dall\'aria cattiva della montagna... Sniff...'],
    ['Ho questo per te: {item}. A letto non mi serve.', 'Questo è per te: {item}.'],
  ],
  oldMan: [
    ['Le fanciulle scomparse sono ancora vive. Credo che un Eroe le salverà...'],
    ['Uhh... Parlo troppo. Grazie per la tua bontà verso un vecchio.'],
    ['Uhh... Volevo darti questo: {item}.', 'Questo è per te: {item}.'],
  ],
  stumpy: [['Allora ti do questo: {item}. Buona fortuna!', 'Questo è per te: {item}.']],
  mazeStart: [['Benvenuto nel labirinto. Arriva in fondo entro {seconds} secondi e vinci questo: {item}.', 'In fondo entro {seconds} secondi, ed è tuo: {item}.'], ['Il tempo parte adesso. Via!']],
  mazeRace: [['Ce l\'hai fatta! Complimenti! Ecco il tuo premio: {item}!', 'Complimenti! È tuo: {item}!']],
  merchantOffers: {
    ask: ['Venite, venite! In vendita a sole {price} Rupie: {item}!', 'Per {price} Rupie: {item}!'],
    prompt: ['Ti interessa?'],
    yes: 'Lo prendo',
    no: 'Non mi serve',
  },
  merchantFree: {
    ask: ['Venite, venite! Questo non costa nulla: {item}!', 'Questo è gratis: {item}!'],
    prompt: ['Ti interessa?'],
    yes: 'Lo prendo',
    no: 'Non mi serve',
  },
  merchantSoldOut: [['Ho venduto tutto. Torna più tardi, va bene?']],
  smithsWelcome: {
    ask: ['Ehi, tu! Benvenuto! Chiedici quello che vuoi!'],
    prompt: ['Che cosa vuoi?'],
    yes: 'Fate qualcosa per me',
    no: 'Sono solo di passaggio',
  },
  smithsAlone: [['Se il mio socio torna, potremo lavorare di nuovo. Da solo non posso fare nulla.']],
  smithsTogether: [
    ['Oh! Che bella giornata! Hai trovato il mio socio! Siamo tanto felici...'],
    ['Torna a trovarci! Faremo qualcosa per te!'],
  ],
  smithsOffer: {
    ask: ['Per te possiamo fare questo: {item}. Gran sconto! Solo 10 Rupie!', 'Per 10 Rupie: {item}!'],
    prompt: ['Affare fatto?'],
    yes: 'Paga 10 Rupie',
    no: 'Un momento',
  },
  smithsAskAgain: { ask: ['Sei sicuro?'], prompt: ['Sei sicuro?'], yes: 'Sì', no: 'Ho cambiato idea' },
  smithsDone: [['Il lavoro è finito: {item}! Ecco, tieni!', 'Finito: {item}!']],
  generousGuy: [['Prendi questo, ma non dirlo a nessuno: {item}. Resti tra noi!', 'Prendi: {item}. Resti tra noi!']],
  capeSign: [['A chi indossa il Mantello darò questo: {item}.', 'Per chi indossa il Mantello: {item}.']],
  tablet: [['Alza la Spada Suprema e riceverai questo: {item}.', 'Alza la Spada Suprema: {item}.']],
  bombShop: [['Merce fresca sul bancone! Comprate, signore, vi prego!']],
  bombShopWithSuperBomb: [
    ['Merce fresca sul bancone! Comprate, signore, vi prego!'],
    ['Ho anche una nuova Super Bomba a sole 100 Rupie! Comprate anche quella!'],
  ],
};

export { ITALIAN_GIVERS };
