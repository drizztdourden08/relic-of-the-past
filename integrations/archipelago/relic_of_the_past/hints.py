"""The telepathic hints of a slot, written into its slot data after the fill.

The app settles everything that does not depend on the placement and sends it in
the player file under `pre_rolled.hints`: which message each hint replaces, the
awkward places it tells, how many item hints it gives, which of this world's
items are worth a hint and the order of the filler lines. This module adds what
only the finished multiworld knows: the item that sits in each awkward place,
and the place, in any world, of each hinted item.

Nothing here is printed, logged or written to the spoiler. The list goes into
the slot data only, which the server gives to this slot's own client.
A player file without `pre_rolled.hints` gets no list, and the game keeps its own text.
"""
from random import Random

from .items import name_of_item

MODES = ("on", "full")


def _plan_of(world):
    plan = (world.options.pre_rolled.value or {}).get("hints")
    if not isinstance(plan, dict) or plan.get("mode") not in MODES:
        return None
    if world.model["options"].get("hints") != plan["mode"]:
        return None
    return plan


def _world_of(world, player: int) -> dict:
    """The name and the game of another slot."""
    multiworld = world.multiworld
    return {"player": multiworld.get_player_name(player), "game": multiworld.game.get(player, "")}


def _owned(world, item) -> dict:
    """The item's own name, with its owner's name and game when it is not this slot's."""
    if item.player == world.player:
        return {"item": item.name}
    return {"item": item.name, **_world_of(world, item.player)}


def _awkward(world, entry: dict):
    """What sits in one awkward place of this world, or None when the world does not hold the place."""
    keys = entry["locations"] if entry["kind"] == "pair" else [entry["location"]]
    places = [world.locations_by_key.get(key) for key in keys]
    if any(place is None or place.item is None for place in places):
        return None
    if entry["kind"] == "pair":
        return {"kind": "pair", "locations": list(keys), "items": [_owned(world, place.item) for place in places]}
    return {"kind": "place", "location": keys[0], **_owned(world, places[0].item)}


def _holders(world, plan: dict, rng: Random) -> list:
    """Every place, in any world, that holds a hinted item of this slot: free places first."""
    names = {name_of_item(key) for key in plan["items"]}
    held = [place for place in world.multiworld.get_filled_locations()
            if place.address is not None and place.item.code is not None
            and place.item.player == world.player and place.item.name in names]
    held.sort(key=lambda place: (place.player, place.name))
    rng.shuffle(held)
    locked = {world.locations_by_key[key] for key in world.model["locked"] if key in world.locations_by_key}
    return [place for place in held if place not in locked] + [place for place in held if place in locked]


def _item_hint(world, place, key_of: dict) -> dict:
    hint = {"kind": "item", "item": place.item.name, "location": place.name}
    if place.player == world.player:
        return {**hint, "key": key_of[place]}
    return {**hint, **_world_of(world, place.player)}


def telepathic_hints(world):
    """The hint list of the slot, or None when its player file asks for none."""
    plan = _plan_of(world)
    if plan is None:
        return None
    seed = f"{world.multiworld.seed_name}:{world.player}:{world.options.seed_text.value}:telepathic-hints"
    rng = Random(seed)
    key_of = {place: key for key, place in world.locations_by_key.items()}
    awkward = [hint for hint in (_awkward(world, entry) for entry in plan["awkward"]) if hint is not None]
    items = [_item_hint(world, place, key_of) for place in _holders(world, plan, rng)[:plan["itemCount"]]]
    fillers = [{"kind": "filler", "line": line} for line in plan["fillers"]]
    contents = [*awkward, *items, *fillers][:len(plan["spots"])]
    told = [{"message_id": spot, **content} for spot, content in zip(plan["spots"], contents)]
    return [*told, {"message_id": plan["sign"], "kind": "sign", "mode": plan["mode"]}]
