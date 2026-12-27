import tempfile
import unittest
from pathlib import Path

import vault

# region: tests
CHEAP = dict(passes=1, memory=64, lanes=1)               # quick settings, for tests only


class Vault(unittest.TestCase):
    def test_what_goes_in_comes_out(self):
        for text in [b"", b"tea", bytes(range(256)) * 50]:
            self.assertEqual(vault.open_box("pw", vault.lock("pw", text, **CHEAP)), text)

    def test_every_single_changed_bit_is_noticed(self):
        box = vault.lock("pw", b"tea at five", **CHEAP)
        for i in range(len(box) * 8):
            changed = bytearray(box)
            changed[i // 8] ^= 1 << i % 8
            with self.assertRaises(vault.CannotOpen):
                vault.open_box("pw", bytes(changed))

    def test_the_same_text_never_looks_the_same(self):
        self.assertNotEqual(vault.lock("pw", b"tea", **CHEAP), vault.lock("pw", b"tea", **CHEAP))
# endregion

    def test_short_files_and_wrong_password(self):
        box = vault.lock("pw", b"tea", **CHEAP)
        for data, password in [(b"", "pw"), (box[:20], "pw"), (box[:-1], "pw"), (box, "pW")]:
            with self.assertRaises(vault.CannotOpen):
                vault.open_box(password, data)

    def test_replace_keeps_the_file_private(self):
        path = Path(tempfile.mkdtemp()) / "notes.txt"
        path.write_text("old")
        vault.replace(path, b"new")
        self.assertEqual(path.read_bytes(), b"new")
        self.assertEqual(path.stat().st_mode & 0o777, 0o600)


if __name__ == "__main__":
    unittest.main()
