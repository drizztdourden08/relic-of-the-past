/* @layer core-game-hooks @kind native */
// The text options of the handheld version. Called from the hooks the text box already has
// (cut_text_load.c, dialog_mirror.c, gba_dialogue.c), so the vendored text engine keeps its lines.
#ifndef HANDHELD_TEXT_H
#define HANDHELD_TEXT_H

#include "src/types.h"
#include "src/util.h"

/** The loaded message, written in pages when the maidens speak. |end| is where it stops; returns the new end. */
uint8 *TextPages_Rewrite(uint8 *end);

/** Before each command of a message: a held button writes the text of the Triforce a line at a time. */
void TextHurry_Step(void);

/** The dialogue the language brought, whatever a session has put over it (session_dialogue.c). */
MemBlk SessionDialogue_Baked(void);

/** Puts the second cartridge's English message in the place of an untouched one of the original. */
void SecondText_Serve(MemBlk *text);

/**
 * A row of the credits is written up to |end|. On the row of the last counter other words take its place.
 * Returns where the row ends now. Call site: Credits_AddNextAttribution (ending.c).
 */
uint16 *LivesUsed_Row(uint16 *end);

#endif  // HANDHELD_TEXT_H
