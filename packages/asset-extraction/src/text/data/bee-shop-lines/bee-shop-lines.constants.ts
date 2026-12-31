/* @layer shared-asset-extraction @kind verbatim @source this project's own lines for the seller of the bee and fairy shop, written in the game's dialogue format */
import type { GroveLanguage } from '../grove-lines/grove-lines.type';

const DOTS = String.fromCharCode(0x2026);

const BEE_SHOP_LINES: Readonly<Partial<Record<GroveLanguage, readonly [pride: string, sameBee: string, goldenBee: string, fairy: string]>>> = {
  de: [
    'O nein... Diese goldene Biene[2]ist unser ganzer Stolz.[Waitkey][Scroll]Eine so seltene Biene kann[Scroll]ich nicht einfach weggeben.',
    'Oh! Du hast eine seltene[2]Biene, genau wie unsere...[3]... ... ...[Waitkey][Scroll]Vielleicht ist sie doch[Scroll]nicht so selten, wie ich[Scroll]dachte.',
    'Vielen Dank![2]Diese goldene Biene... Ist[3]sie nicht wunderschön?',
    'Vielen Dank![2]Das ist eine Fee.[3]Pass gut auf sie auf!',
  ],
  nl: [
    'O jee... Die gouden bij is[2]onze trots.[Waitkey][Scroll]Zo\'n zeldzame bij kan ik[Scroll]niet zomaar weggeven.',
    'O! Je hebt een zeldzame bij,[2]net als die van ons...[3]... ... ...[Waitkey][Scroll]Misschien is hij toch niet[Scroll]zo zeldzaam als ik dacht.',
    'Hartelijk dank![2]Die gouden bij... Is hij[3]niet prachtig?',
    'Hartelijk dank![2]Dat is een fee.[3]Zorg goed voor haar!',
  ],
  pl: [
    'Ojej... Ta złota pszczoła to[2]nasza duma.[Waitkey][Scroll]Nie mogę tak po prostu[Scroll]oddać tak rzadkiej pszczoły.',
    'Och! Masz rzadką pszczołę,[2]taką jak nasza...[3]... ... ...[Waitkey][Scroll]Może nie jest jednak tak[Scroll]rzadka, jak myślałem.',
    'Bardzo dziękuję![2]Ta złota pszczoła... Czy[3]nie jest piękna?',
    'Bardzo dziękuję![2]To jest wróżka.[3]Dbaj o nią dobrze!',
  ],
  sv: [
    'Oj då... Det gyllene biet är[2]vår stolthet.[Waitkey][Scroll]Ett så sällsynt bi kan jag[Scroll]inte bara ge bort.',
    'Oj! Du har ett sällsynt bi,[2]precis som vårt...[3]... ... ...[Waitkey][Scroll]Det kanske inte är så[Scroll]sällsynt som jag trodde.',
    'Tack så mycket![2]Det gyllene biet... Är det[3]inte vackert?',
    'Tack så mycket![2]Det är en fe.[3]Ta väl hand om henne!',
  ],
  es: [
    'Ay, no... Esa abeja dorada[2]es nuestro orgullo.[Waitkey][Scroll]No puedo entregar sin más[Scroll]una abeja tan rara.',
    '¡Oh! Tienes una abeja rara,[2]igual que la nuestra...[3]... ... ...[Waitkey][Scroll]Quizá no sea tan rara como[Scroll]yo pensaba.',
    '¡Muchas gracias![2]Esa abeja dorada... ¿No es[3]una belleza?',
    '¡Muchas gracias![2]Es un hada.[3]¡Cuídala bien!',
  ],
  fr: [
    'Oh non... Cette abeille[2]dorée est notre fierté.[Waitkey][Scroll]Je ne peux pas donner une[Scroll]abeille aussi rare.',
    'Oh ! Tu as une abeille[2]rare, comme la nôtre...[3]... ... ...[Waitkey][Scroll]Elle n\'est peut-être pas[Scroll]aussi rare que je croyais.',
    'Merci beaucoup ![2]Cette abeille dorée...[3]N\'est-elle pas belle ?',
    'Merci beaucoup ![2]C\'est une fée.[3]Prends bien soin d\'elle !',
  ],
  it: [
    'Oh, no... Quell\'ape dorata[2]è il nostro orgoglio.[Waitkey][Scroll]Non posso dare via così[Scroll]un\'ape tanto rara.',
    'Oh! Hai un\'ape rara,[2]proprio come la nostra...[3]... ... ...[Waitkey][Scroll]Forse non è così rara come[Scroll]pensavo.',
    'Grazie mille![2]Quell\'ape dorata... Non è[3]una meraviglia?',
    'Grazie mille![2]Quella è una fata.[3]Prenditi cura di lei!',
  ],
  pt: [
    'Oh, não... Essa abelha[2]dourada é o nosso orgulho.[Waitkey][Scroll]Não posso simplesmente dar[Scroll]uma abelha tão rara.',
    'Oh! Você tem uma abelha[2]rara, igual à nossa...[3]... ... ...[Waitkey][Scroll]Talvez ela não seja tão[Scroll]rara quanto eu pensava.',
    'Muito obrigado![2]Essa abelha dourada... Não[3]é uma beleza?',
    'Muito obrigado![2]Essa é uma fada.[3]Cuide bem dela!',
  ],
  ja: [
    `あの 金のハチは${DOTS}[2]わたしたちの ほこりです。[Waitkey][Scroll]めずらしい ハチなので[Scroll]おゆずり できません。`,
    `おや! めずらしい ハチを[2]おもちですね${DOTS}[3]${DOTS}${DOTS}[Waitkey][Scroll]思ったほど めずらしく[Scroll]ないのかも しれません。`,
    'ありがとうございます![2]金のハチは とても[3]きれいでしょう?',
    'ありがとうございます![2]それは ようせいです。[3]だいじに してくださいね!',
  ],
};

const BEE_SHOP_PLACE = 90;

const BEE_SHOP_LINE_COUNT = 4;

export { BEE_SHOP_LINE_COUNT, BEE_SHOP_LINES, BEE_SHOP_PLACE };
