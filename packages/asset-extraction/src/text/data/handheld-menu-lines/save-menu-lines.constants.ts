/* @layer shared-asset-extraction @kind verbatim @source this project's own lines for the save menu and the start of a file, written in the game's dialogue format */
import type { HandheldMenuLanguage } from './handheld-menu-lines.type';

const SAVE_MENU_LINES: Readonly<Record<HandheldMenuLanguage, readonly string[]>> = {
  en: [
    '> Continue Game[2]   Save and Go On[3]   Save and Quit[Choose3]',
    'Where do you want to start?[2]    > Where I saved[3]       The usual place[Choose]',
    'How do you want to play?[2]    > Alone[3]       Together[Choose]',
  ],
  de: [
    '> Weiterspielen[2]   Speichern und weiter[3]   Speichern und beenden[Choose3]',
    'Wo möchtest Du beginnen?[2]    > Wo ich gespeichert habe[3]       Am üblichen Ort[Choose]',
    'Wie möchtest Du spielen?[2]    > Allein[3]       Zusammen[Choose]',
  ],
  es: [
    '> Continuar[2]   Guardar y seguir[3]   Guardar y salir[Choose3]',
    '¿Dónde quieres empezar?[2]    > Donde guardé[3]       En el lugar de siempre[Choose]',
    '¿Cómo quieres jugar?[2]    > Solo[3]       Juntos[Choose]',
  ],
  fr: [
    '> Continuer[2]   Sauvegarder et continuer[3]   Sauvegarder et quitter[Choose3]',
    'Où veux-tu commencer ?[2]    > Là où j\'ai sauvegardé[3]       Au lieu habituel[Choose]',
    'Comment veux-tu jouer ?[2]    > Seul[3]       Ensemble[Choose]',
  ],
  it: [
    '> Continua[2]   Salva e continua[3]   Salva ed esci[Choose3]',
    'Dove vuoi iniziare?[2]    > Dove ho salvato[3]       Nel solito posto[Choose]',
    'Come vuoi giocare?[2]    > Da solo[3]       Insieme[Choose]',
  ],
  nl: [
    '> Doorspelen[2]   Opslaan en doorspelen[3]   Opslaan en stoppen[Choose3]',
    'Waar wil je beginnen?[2]    > Waar ik opsloeg[3]       Op de gewone plek[Choose]',
    'Hoe wil je spelen?[2]    > Alleen[3]       Samen[Choose]',
  ],
  pl: [
    '> Graj dalej[2]   Zapisz i graj dalej[3]   Zapisz i zakończ[Choose3]',
    'Gdzie chcesz zacząć?[2]    > Tam, gdzie zapisałem[3]       W zwykłym miejscu[Choose]',
    'Jak chcesz grać?[2]    > Samemu[3]       Razem[Choose]',
  ],
  pt: [
    '> Continuar[2]   Salvar e continuar[3]   Salvar e sair[Choose3]',
    'Onde queres começar?[2]    > Onde salvei[3]       No lugar de sempre[Choose]',
    'Como queres jogar?[2]    > Sozinho[3]       Juntos[Choose]',
  ],
  sv: [
    '> Spela vidare[2]   Spara och spela vidare[3]   Spara och avsluta[Choose3]',
    'Var vill du börja?[2]    > Där jag sparade[3]       På den vanliga platsen[Choose]',
    'Hur vill du spela?[2]    > Ensam[3]       Tillsammans[Choose]',
  ],
  ja: [
    '> つづける[2]   セーブして つづける[3]   セーブして おわる[Choose3]',
    'どこから はじめますか?[2]    > セーブした ばしょ[3]       いつもの ばしょ[Choose]',
    'どう あそびますか?[2]    > ひとりで[3]       みんなで[Choose]',
  ],
};

export { SAVE_MENU_LINES };
