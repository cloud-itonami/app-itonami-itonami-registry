import hashlib
import io
import sys
import tempfile
import unittest
from pathlib import Path
from unittest import mock

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts'))

import build_assoc_android as android

DATA = b'pinned file'
DIGEST = hashlib.sha256(DATA).hexdigest()


class PinnedSourceTests(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        kept = mock.patch.object(android, 'PINNED', Path(temp.name) / 'pinned')
        kept.start()
        self.addCleanup(kept.stop)

    def fetch(self, answer):
        with mock.patch.object(android, 'urlopen', side_effect=answer) as urlopen:
            return android.pinned_source('LICENSE', DIGEST), urlopen.call_count

    def test_second_build_needs_no_network(self):
        self.assertEqual(self.fetch(lambda *a, **k: io.BytesIO(DATA)), (DATA, 1))
        self.assertEqual(self.fetch(OSError('no network')), (DATA, 0))

    def test_changed_copy_is_not_used(self):
        self.fetch(lambda *a, **k: io.BytesIO(DATA))
        (android.PINNED / DIGEST).write_bytes(b'other')
        self.assertEqual(self.fetch(lambda *a, **k: io.BytesIO(DATA)), (DATA, 1))

    def test_wrong_download_is_refused_and_not_kept(self):
        with self.assertRaises(ValueError):
            self.fetch(lambda *a, **k: io.BytesIO(b'other'))
        self.assertFalse((android.PINNED / DIGEST).exists())


if __name__ == '__main__':
    unittest.main()
