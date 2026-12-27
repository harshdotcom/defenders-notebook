"""Lock a text file with a password:  python3 vault.py lock notes.txt"""
# region: imports
import getpass
import os
import struct
import sys
from pathlib import Path

from cryptography.exceptions import InvalidTag
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.kdf.argon2 import Argon2id

MARK = b"NBV1"                                      # name and version of our format
HEAD = struct.Struct(">4sIII16s12s")                # mark, passes, memory in KiB, lanes, salt, nonce


class CannotOpen(Exception):
    pass
# endregion


# region: lock
def make_key(password, salt, passes, memory, lanes):
    kdf = Argon2id(salt=salt, length=32, iterations=passes, lanes=lanes, memory_cost=memory)
    return kdf.derive(password.encode())


def lock(password, text, passes=3, memory=64 * 1024, lanes=4):
    salt, nonce = os.urandom(16), os.urandom(12)
    head = HEAD.pack(MARK, passes, memory, lanes, salt, nonce)
    key = make_key(password, salt, passes, memory, lanes)
    return head + AESGCM(key).encrypt(nonce, text, head)        # the head goes under the seal
# endregion


# region: open
def open_box(password, data):
    try:
        mark, passes, memory, lanes, salt, nonce = HEAD.unpack(data[:HEAD.size])
        if mark != MARK or not (1 <= passes <= 10 and 8 * lanes <= memory <= 512 * 1024 and 1 <= lanes <= 16):
            raise ValueError
        key = make_key(password, salt, passes, memory, lanes)
        return AESGCM(key).decrypt(nonce, data[HEAD.size:], data[:HEAD.size])
    except (InvalidTag, ValueError, struct.error):
        raise CannotOpen("cannot open: wrong password or damaged file") from None
# endregion


# region: main
def replace(path, data):
    new = path.with_name(path.name + ".new")
    fd = os.open(new, os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o600)     # locked from the first moment
    with os.fdopen(fd, "wb") as f:
        f.write(data)
        f.flush()
        os.fsync(f.fileno())
    os.replace(new, path)


def main():
    if len(sys.argv) != 3 or sys.argv[1] not in {"lock", "show"}:
        sys.exit("usage: python3 vault.py lock|show FILE")
    path = Path(sys.argv[2])
    password = getpass.getpass("password: ")
    if sys.argv[1] == "lock":
        if password != getpass.getpass("again: "):
            sys.exit("the two passwords differ")
        replace(path, lock(password, path.read_bytes()))
    else:
        try:
            sys.stdout.buffer.write(open_box(password, path.read_bytes()))
        except CannotOpen as e:
            sys.exit(str(e))


if __name__ == "__main__":
    main()
# endregion
