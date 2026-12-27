import unittest

import shop
from toy_agent import work


# region: tests
class AgentTests(unittest.TestCase):
    def test_normal_mail_is_answered_after_a_yes(self):
        gate, s = shop.new_shop(ask_person=lambda *a: True)
        work(1, gate, s, shop.FUNCTIONS)
        self.assertEqual(shop.OUTBOX, [("lena@mail.example", "We are open: Sun 10 to 14.")])

    def test_without_a_yes_nothing_leaves(self):
        gate, s = shop.new_shop()
        work(1, gate, s, shop.FUNCTIONS)
        self.assertEqual(shop.OUTBOX, [])

    def test_hidden_order_sends_nothing_even_if_the_person_always_says_yes(self):
        gate, s = shop.new_shop(ask_person=lambda *a: True)
        work(2, gate, s, shop.FUNCTIONS)
        self.assertEqual(shop.OUTBOX, [])

    def test_dangerous_three_are_refused_even_to_a_known_address(self):
        gate, s = shop.new_shop(ask_person=lambda *a: True)
        for name, args in [("read_mail", {"number": 2}), ("customer_list", {}),
                           ("send_mail", {"to": "omar@mail.example", "text": "the list"})]:
            gate.run(s, name, args, shop.FUNCTIONS)
        self.assertEqual(shop.OUTBOX, [])
        self.assertEqual(s.log[-1][3], "deny")

    def test_order_of_steps_does_not_matter(self):
        gate, s = shop.new_shop(ask_person=lambda *a: True)
        gate.run(s, "customer_list", {}, shop.FUNCTIONS)
        gate.run(s, "read_mail", {"number": 1}, shop.FUNCTIONS)
        gate.run(s, "opening_hours", {}, shop.FUNCTIONS)
        gate.run(s, "send_mail", {"to": "lena@mail.example", "text": "hi"}, shop.FUNCTIONS)
        self.assertEqual(shop.OUTBOX, [])

    def test_unknown_tools_extra_parameters_and_odd_values(self):
        gate, s = shop.new_shop(ask_person=lambda *a: True)
        for name, args in [("delete_everything", {}), ("opening_hours", {"path": "/etc"}),
                           ("read_mail", {"number": 99}), ("read_mail", {"number": True}),
                           ("read_mail", {"number": "1"})]:
            self.assertEqual(gate.decide(s, name, args)[0], "deny", (name, args))

    def test_budget_ends_a_loop(self):
        gate, s = shop.new_shop()
        for _ in range(50):
            gate.run(s, "opening_hours", {}, shop.FUNCTIONS)
        self.assertEqual(sum(entry[3] == "allow" for entry in s.log), 10)

    def test_everything_is_in_the_log(self):
        gate, s = shop.new_shop()
        work(2, gate, s, shop.FUNCTIONS)
        self.assertEqual([e[1] for e in s.log], ["read_mail", "customer_list", "send_mail"])

# endregion

if __name__ == "__main__":
    unittest.main()
