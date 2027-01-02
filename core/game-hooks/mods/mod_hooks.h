/* @layer core-game-hooks @kind native */
// The places in the game where the rules of a mod may answer (mod_gate.c, mod_hooks.c).
//
// The host says with one bit per place what the active mods ask for. The word is taken over at the start
// of a frame, before the pad is read, and is 0 under Vanilla Safe whatever the host asked for. With no mod
// every place costs one comparison and the game gets its own value back.
//
// The word is a plain variable and no byte of the game's memory: a state or a save made with mods is the
// same block as one made without them.
#ifndef GAME_HOOKS_MODS_MOD_HOOKS_H
#define GAME_HOOKS_MODS_MOD_HOOKS_H

#include "src/types.h"

// Frozen: the host names the places by these bits.
enum {
  kModHook_Frame = 1u << 0,   // told once a frame, after the game's own work and before the picture
  kModHook_Pad = 1u << 1,     // the buttons of the frame
  kModHook_Hurt = 1u << 2,    // what a touch or a shot takes from the player
  kModHook_Fall = 1u << 3,    // what a fall takes from him
  kModHook_Harm = 1u << 4,    // what a blow takes from a sprite; about: its type
  kModHook_Drop = 1u << 5,    // what a defeated enemy leaves; about: the place in the packs
  kModHook_Price = 1u << 6,   // what a seller asks; about: the seller (seller_prices.h)
  kModHook_Walk = 1u << 7,    // the pace on foot
  kModHook_Music = 1u << 8,   // the song behind a door; about: the entrance
  kModHook_Magic = 1u << 9,   // what an item takes from the meter; about: its row in the cost table
  kModHook_Chest = 1u << 10,  // what a chest holds; about: the room, times 8, plus the chest
  kModHook_Sprite = 1u << 11, // whether a mod moves a sprite itself; about: its slot, and its type times 256
  kModHook_Saved = 1u << 12,  // told as the game stores its file; about: the place of the file
  kModHook_Opened = 1u << 13, // told as a stored file comes into play
  kModHook_Song = 1u << 14,   // the song that begins now, wherever it comes from
  kModHook_Sound = 1u << 15,  // a sound the game asks for; about: its channel (sound_hooks.h)
  kModHook_Shop = 1u << 16,   // what a shop asks; about: the type of its sprite times 256, plus the good
  kModHook_Talk = 1u << 17,   // the line a person of a mod says now; about: its number
  kModHook_Found = 1u << 18,  // told as the player gets an item of a mod; kModItem_First plus its number
  kModHook_All = (1u << 19) - 1,
};

// Above every number of the game, so an item of a mod is never taken for one of its items.
enum { kModItem_First = 0x100 };

// The two ends of the time in which mods may answer: the frame takes over what the host asked for, and
// after its end nobody is asked, so a question of the host between two frames gets the game's own value.
void Mods_Open(void);
void Mods_Close(void);

// Whether a mod may answer |hook| now. Never while the core only tries something out (calculation.h).
bool Mods_Wants(uint32 hook);

// The same for the songs and sounds, which the game hands to its chip after the frame has ended.
bool Mods_WantsAtChip(uint32 hook);

// Whether a mod asked for sprites of |type|.
bool Mods_WantsSprite(uint8 type);

// The host's answer to |hook|, which is |value| when nobody changes it.
int Mods_Ask(uint32 hook, int value, int about);

// The first and the last of a frame. The first gives back the buttons the frame runs with.
int Mods_FrameStart(int inputs);
void Mods_FrameEnd(void);

// The file of the game is stored, or a stored one is in the game's memory now (gba_save_bank.c).
void Mods_FileSaved(int sram_offset);
void Mods_FileOpened(int sram_offset);

// Carries out what the rules asked for in this frame (mod_moves.c).
void Mods_RunMoves(void);

// The game's memory, or NULL while no mod asked for a place.
const uint8 *WasmGetModRam(void);

uint8 Mods_Hurt(uint8 dmg);
uint8 Mods_Fall(uint8 dmg);
uint8 Mods_Harm(int k, uint8 dmg);
uint8 Mods_Drop(uint8 at, uint8 drop);
uint16 Mods_Price(int seller, uint16 price);

// The price |seller| names in his line. He stays with it until he names one again.
uint16 Mods_NamePrice(int seller, uint16 price);

uint8 Mods_WalkSpeed(uint8 vel);
uint8 Mods_EntranceMusic(int entrance, uint8 song);
uint8 Mods_MagicCost(uint8 item, uint8 cost);
uint8 Mods_Song(uint8 song);
uint8 Mods_Sound(int channel, uint8 raw);
int Mods_ShopPrice(int k, int price);

// The same for a good known by the type of its sprite times 256, plus its number.
int Mods_GoodPrice(int good, int price);

int Mods_Talk(int person, int line);
void Mods_Found(int item);
uint8 Mods_ChestItem(uint16 room, int chest, uint8 item);

// True when a mod moved and drew sprite |k| itself, so the game leaves it alone for this frame.
bool Mods_TakesSprite(int k);

#endif  // GAME_HOOKS_MODS_MOD_HOOKS_H
