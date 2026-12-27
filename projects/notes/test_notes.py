import unittest

import attacks
import notes
import notes_unsafe


class Attacks(unittest.TestCase):
    def test_every_attack_works_on_the_unsafe_app(self):
        for attack in attacks.ALL:
            with self.subTest(attack.__name__):
                self.assertTrue(attack(notes_unsafe))

    def test_no_attack_works_on_the_fixed_app(self):
        for attack in attacks.ALL:
            with self.subTest(attack.__name__):
                self.assertFalse(attack(notes))

    def test_the_fixed_app_still_works(self):
        _, token = attacks.newcomer(notes)
        number = notes.add_note(token, "2 < 3")
        self.assertEqual(notes.show_note(token, number), "<p>2 &lt; 3</p>")
        self.assertEqual(notes.show_note("nonsense", number), "please log in")


if __name__ == "__main__":
    unittest.main()
