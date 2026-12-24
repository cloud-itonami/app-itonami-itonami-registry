import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts'))
from profile_tree import allowed


class ProfileTreeTests(unittest.TestCase):
    """AWAI-476: add_profile.py takes the Itonami definitions and still refuses state and secrets."""

    def test_definitions_accepted(self):
        for path in ('itonami.edn', 'yakuwari.edn', 'SOUL.md', 'config.yaml', 'cron/jobs.json', 'skills/x/SKILL.md'):
            self.assertTrue(allowed(path), path)

    def test_state_and_secrets_refused(self):
        for path in ('secrets.edn', 'auth.json', '.env', 'state.db', 'skills/x/.env', 'memories/itonami.edn',
                     'sessions/yakuwari.edn', 'logs/run.edn', 'cache/x.py', 'workspace/ledger.jsonl'):
            self.assertFalse(allowed(path), path)


if __name__ == '__main__':
    unittest.main()
