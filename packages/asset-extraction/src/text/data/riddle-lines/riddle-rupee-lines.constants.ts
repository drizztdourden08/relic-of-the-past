/* @layer shared-asset-extraction @kind verbatim @source this project's own lines for a lumberjack who pays for the last riddle, written in the game's dialogue format */
import type { RiddleLanguage } from './riddle-lines.type';

const RIDDLE_RUPEE_LINES: Readonly<Record<RiddleLanguage, readonly [last: string, noMore: string]>> = {
  en: [
    'All ten riddles solved![Sound 45][2]That was my very last one.[3]You are too good for me![Waitkey][Scroll]Here, take 300 Rupees. You[Scroll]have earned them!',
    'Hm... I cannot think of any[2]more riddles...',
  ],
  de: [
    'Alle zehn Rätsel gelöst![Sound 45][2]Das war mein letztes. Gegen[3]Dich komme ich nicht an![Waitkey][Scroll]Hier, nimm 300 Rubine. Du[Scroll]hast sie verdient!',
    'Hm... Mir fallen keine[2]Rätsel mehr ein...',
  ],
  nl: [
    'Alle tien raadsels opgelost![Sound 45][2]Dat was mijn laatste. Van[3]jou kan ik niet winnen![Waitkey][Scroll]Hier, neem 300 Rupees. Je[Scroll]hebt ze verdiend!',
    'Hm... Ik kan geen raadsels[2]meer bedenken...',
  ],
  pl: [
    'Wszystkie dziesięć zagadek![Sound 45][2]To była moja ostatnia.[3]Z tobą nie wygram![Waitkey][Scroll]Weź te 300 rupii.[Scroll]Należą się tobie!',
    'Hm... Nie mam już więcej[2]zagadek...',
  ],
  sv: [
    'Alla tio gåtor lösta![Sound 45][2]Det var min sista. Dig kan[3]jag inte slå![Waitkey][Scroll]Här, ta 300 rupier. Du har[Scroll]förtjänat dem!',
    'Hm... Jag kommer inte på[2]några fler gåtor...',
  ],
  es: [
    '¡Los diez acertijos![Sound 45][2]Ese era el último. ¡No[3]puedo contigo![Waitkey][Scroll]Toma, 300 rupias. ¡Te las[Scroll]has ganado!',
    'Hum... No se me ocurren más[2]acertijos...',
  ],
  fr: [
    'Les dix énigmes résolues ![Sound 45][2]C\'était ma dernière. Tu es[3]trop fort pour moi ![Waitkey][Scroll]Tiens, 300 rubis. Tu les[Scroll]as bien mérités !',
    'Hum... Je ne trouve plus[2]d\'énigmes...',
  ],
  it: [
    'Tutti e dieci risolti![Sound 45][2]Era il mio ultimo[3]indovinello. Sei un asso![Waitkey][Scroll]Ecco 300 rupie. Te le sei[Scroll]meritate!',
    'Mah... Non mi vengono altri[2]indovinelli...',
  ],
  pt: [
    'Todas as dez charadas![Sound 45][2]Essa era a última. Não[3]posso com você![Waitkey][Scroll]Tome, 300 rupias. Você as[Scroll]mereceu!',
    'Hum... Não me vem mais[2]nenhuma charada...',
  ],
  ja: [
    '10もん ぜんぶ とけたな![Sound 45][2]いまのが さいごだ。[3]キミには かなわないよ![Waitkey][Scroll]300ルピーを あげよう。[Scroll]うけとってくれ!',
    'うーん もう なぞなぞが[2]思いつかないや。',
  ],
};

export { RIDDLE_RUPEE_LINES };
