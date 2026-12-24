import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts'))
import secret_scan  # noqa: E402

# Built from parts so that no credential-shaped literal is in the repository.
SAMPLES = {
    'private-key': '-----BEGIN OPENSSH ' + 'PRIVATE KEY-----',
    'github-token': 'gh' + 'p_' + 'a1' * 18,
    'llm-api-key': 'sk-' + 'ant-' + 'x9' * 20,
    'aws-access-key': 'AKI' + 'A' + 'Z2' * 8,
    'linear-api-key': 'lin_' + 'api_' + 'b3' * 20,
    'slack-token': 'xox' + 'b-' + '1234567890' * 3,
}


class SecretScanTests(unittest.TestCase):
    def test_published_files_are_clean(self):
        secret_scan.check(ROOT)

    def test_every_rule_refuses_without_printing_the_value(self):
        self.assertEqual(set(SAMPLES), set(secret_scan.RULES))
        for folder in ('profiles/x/substance', 'absorbed/x'):
            for rule, sample in SAMPLES.items():
                with self.subTest(folder=folder, rule=rule), tempfile.TemporaryDirectory() as tmp:
                    target = Path(tmp) / folder / 'config.yaml'
                    target.parent.mkdir(parents=True)
                    target.write_text(f'ok: 1\nkey: {sample}\n')
                    with self.assertRaises(ValueError) as caught:
                        secret_scan.check(Path(tmp))
                    self.assertIn(f"'{folder}/config.yaml', 2, '{rule}'", str(caught.exception))
                    self.assertNotIn(sample, str(caught.exception))

    def test_names_and_references_are_not_findings(self):
        with tempfile.TemporaryDirectory() as tmp:
            target = Path(tmp) / 'absorbed/x/README.md'
            target.parent.mkdir(parents=True)
            target.write_text('api_key: ${MURAKUMO_API_KEY}\nask-for-approval, task-runner\nsha256:' + 'ab' * 32 + '\n')
            secret_scan.check(Path(tmp))


if __name__ == '__main__':
    unittest.main()
