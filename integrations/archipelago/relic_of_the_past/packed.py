"""The packed form of `pre_rolled`, for a server that builds the player file itself.

An Archipelia server writes the player file of a race from the options of the lobby, and one
message to it holds less than the block. So the app may send the block packed:
`{"packed": "<base64 of the gzipped JSON>"}`. Besides the usual parts it then holds `seed` and
`accessibility`, which are options of their own in a file the app writes.

The size is checked while unpacking, step by step, so a tiny file cannot fill the memory of the
computer that generates.
"""
import base64
import binascii
import json
import zlib

from Options import Accessibility, OptionError

PACKED_KEY = "packed"
UNPACKED_LIMIT = 1024 * 1024
PACKED_LIMIT = 256 * 1024
STEP = 64 * 1024
GZIP = 16 + zlib.MAX_WBITS


def _refuse(player: str, why: str) -> OptionError:
    return OptionError(f"{player}: the packed pre_rolled {why}. Open the race again from the app.")


def _inflate(player: str, data: bytes) -> bytes:
    inflater = zlib.decompressobj(GZIP)
    parts, size, rest = [], 0, data
    while not inflater.eof:
        part = inflater.decompress(rest, STEP)
        rest = inflater.unconsumed_tail
        if not part and not rest:
            raise _refuse(player, "is cut off")
        size += len(part)
        if size > UNPACKED_LIMIT:
            raise _refuse(player, f"is larger than {UNPACKED_LIMIT // 1024} KB when unpacked")
        parts.append(part)
    return b"".join(parts)


def unpacked(player: str, packed) -> dict:
    """The block inside a packed one, or an OptionError that says what is wrong with it."""
    if not isinstance(packed, str) or len(packed) > PACKED_LIMIT:
        raise _refuse(player, f"is no text of at most {PACKED_LIMIT // 1024} KB")
    try:
        block = json.loads(_inflate(player, base64.b64decode(packed, validate=True)).decode("utf-8"))
    except (binascii.Error, zlib.error, UnicodeDecodeError, json.JSONDecodeError, RecursionError) as error:
        raise _refuse(player, "cannot be read") from error
    if not isinstance(block, dict):
        raise _refuse(player, "holds no block")
    return block


def unpack_options(world) -> bool:
    """Puts the block of a packed pre_rolled in its place, with the options it brings along."""
    given = world.options.pre_rolled.value or {}
    if PACKED_KEY not in given:
        return False
    block = unpacked(world.player_name, given[PACKED_KEY])
    world.options.pre_rolled.value = block
    world.options.seed_text.value = str(block.get("seed", ""))
    world.options.accessibility = Accessibility.from_any(block.get("accessibility", Accessibility.default))
    return True
