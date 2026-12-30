/* @layer core-game-hooks @kind native */
#ifndef SESSION_MARKS_H
#define SESSION_MARKS_H

// A mark says that something is under way: a grant waits for its receipt, a door for its room, a colour row
// is lent. It lives beside the game memory, so no save carries it. Written in front of such a variable,
// SESSION_MARK puts it with all the others, and what is said below then holds for it without a line more.
//
// What the host sets (rules, tables, pictures) and what only draws a frame is no mark.
#define SESSION_MARK __attribute__((section("session_marks")))

// Every mark back to the value it starts the app with. A loaded save and a quit are a new beginning: what
// was under way before does not belong to it.
void SessionMarks_Reset(void);

// The marks as they are now, and back again, for a query that runs game code and puts the memory back.
void SessionMarks_Keep(void);
void SessionMarks_PutBack(void);

// Once a frame with the module of this frame and of the one before: a way back to the title, to the choice
// of a file or to the load of one ends what was under way.
void SessionMarks_FrameEnd(int module, int module_before);

#endif // SESSION_MARKS_H
