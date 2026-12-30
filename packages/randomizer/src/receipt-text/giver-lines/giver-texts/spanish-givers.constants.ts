/* @layer shared-game @kind verbatim @source the words of the people who give an item in a seed, shown in the game's text box */
import type { GiverTexts } from './giver-texts.type';

const SPANISH_GIVERS: GiverTexts = {
  uncle: [
    ['Ahh... No quería meterte en esto... Te dije que te quedaras en casa...'],
    ['Toma esto y escucha: {item}.', '{item}. Tómalo y escucha.'],
    ['La espada puede concentrar tu fuerza: mantén el golpe y suéltalo.'],
    ['¡Tú puedes! Salva a la Princesa... Zelda es tu... ...'],
  ],
  zoraGreets: {
    ask: ['¡Uaj ja ja! ¿Qué quieres, hombrecito? ¿Tienes algo que pedirme?'],
    prompt: ['¿Qué quieres?'],
    yes: '¿Qué vendes?',
    no: 'Solo pasaba',
  },
  zoraPrice: {
    ask: ['¡Uaj ja ja! Aquí nada es gratis. Por {price} Rupias: {item}.', 'Por {price} Rupias: {item}.'],
    prompt: ['¿Qué haces?'],
    yes: 'Pagar {price} Rupias',
    no: 'Mejor no',
  },
  zoraFree: {
    ask: ['¡Uaj ja ja! Hoy no pido nada por esto: {item}.', 'Esto es gratis: {item}.'],
    prompt: ['¿Qué haces?'],
    yes: 'Aceptarlo',
    no: 'Mejor no',
  },
  zoraSells: [
    ['¡Uaj ja ja! Aquí tienes: {item}. Y te llevas un regalo.', 'Aquí tienes: {item}.'],
    ['Puedes usar los caminos mágicos del agua. Unen lagos y ríos.'],
    ['Si ves un remolino, sumérgete. ¡Quién sabe dónde saldrás!'],
  ],
  sickKid: [
    ['No puedo salir porque estoy enfermo... Cof, cof...'],
    ['Dicen que este resfriado viene del aire malo de la montaña... Snif...'],
    ['Tengo esto para ti: {item}. En la cama no lo uso.', 'Esto es para ti: {item}.'],
  ],
  oldMan: [
    ['Las doncellas perdidas siguen vivas. Creo que un Héroe las salvará...'],
    ['Uf... Hablo demasiado. Gracias por tu bondad con un viejo como yo.'],
    ['Uf... Quería darte esto: {item}.', 'Esto es para ti: {item}.'],
  ],
  stumpy: [['Entonces te doy esto: {item}. ¡Buena suerte!', 'Esto es para ti: {item}.']],
  mazeStart: [['Bienvenido al laberinto. Llega al final en {seconds} segundos y ganas esto: {item}.', 'Al final en {seconds} segundos, y es tuyo: {item}.'], ['El tiempo empieza ahora. ¡Ya!']],
  mazeRace: [['¡Lo lograste! ¡Felicidades! Este es tu premio: {item}.', '¡Felicidades! Es tuyo: {item}.']],
  merchantOffers: {
    ask: ['¡Acércate! Lo vendo por solo {price} Rupias: {item}.', 'Por {price} Rupias: {item}.'],
    prompt: ['¿Te interesa?'],
    yes: 'Me lo llevo',
    no: 'No lo necesito',
  },
  merchantFree: {
    ask: ['¡Acércate! Esto no te cuesta nada: {item}.', 'Esto es gratis: {item}.'],
    prompt: ['¿Te interesa?'],
    yes: 'Me lo llevo',
    no: 'No lo necesito',
  },
  merchantSoldOut: [['Lo he vendido todo. Vuelve más tarde, ¿vale?']],
  smithsWelcome: {
    ask: ['¡Oye, tú! ¡Bienvenido! ¡Pídenos lo que quieras!'],
    prompt: ['¿Qué quieres?'],
    yes: 'Haced algo para mí',
    no: 'Solo estoy de paso',
  },
  smithsAlone: [['Si vuelve mi compañero, podremos trabajar otra vez. Solo, no puedo hacer nada.']],
  smithsTogether: [
    ['¡Oh! ¡Qué gran día! ¡Encontraste a mi compañero! Estamos muy felices...'],
    ['¡Vuelve por aquí! ¡Entonces haremos algo para ti!'],
  ],
  smithsOffer: {
    ask: ['Te preparamos esto: {item}. ¡Gran descuento! ¡Solo 10 Rupias!', 'Por 10 Rupias: {item}.'],
    prompt: ['¿Trato hecho?'],
    yes: 'Pagar 10 Rupias',
    no: 'Un momento',
  },
  smithsAskAgain: { ask: ['¿Seguro?'], prompt: ['¿Seguro?'], yes: 'Sí', no: 'He cambiado de idea' },
  smithsDone: [['El trabajo está listo: {item}. ¡Toma!', 'Ya está listo: {item}.']],
  generousGuy: [['Toma esto, pero no se lo digas a nadie: {item}. Queda entre nosotros.', 'Toma: {item}. Queda entre nosotros.']],
  capeSign: [['A quien lleve la Capa le daré esto: {item}.', 'Para quien lleve la Capa: {item}.']],
  tablet: [['Alza la Espada Maestra y recibirás esto: {item}.', 'Alza la Espada Maestra: {item}.']],
  bombShop: [['¡Género fresco en el mostrador! ¡Compre, señor, por favor!']],
  bombShopWithSuperBomb: [
    ['¡Género fresco en el mostrador! ¡Compre, señor, por favor!'],
    ['¡También tengo una Superbomba nueva por solo 100 Rupias! ¡Cómprela!'],
  ],
};

export { SPANISH_GIVERS };
