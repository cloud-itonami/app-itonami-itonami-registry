import hashlib
import json
import re
import sys
import unicodedata
import unittest
from pathlib import Path

import edn_format

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts'))
import secret_scan  # noqa: E402

PROPOSAL_DIR = ROOT / 'catalogs/proposals/shinario'
PROPOSAL_JSON = ROOT / 'catalogs/proposals/shinario.json'
SOURCE_COMMIT = 'fd0ff1602a744103f35e2df28e3fcb045daefc17'
SOURCE_PR = 'cloud-itonami/itonami#533'
STORE_DESCRIPTION = (
    '類型の人たちの反応をシミュレーションして、判断の材料を作ります。'
    '未来を言い当てるものではありません。実在の個人は演じません。外れた結果も公開します。'
)
REQUIRED_STORE_PHRASES = (
    '言い当てるものではありません',
    '判断の材料',
    '実在の個人は演じません',
    '外れた結果も公開',
)
BANNED_TERMS = (
    '必ず', '間違いなく', '確実に', '買うべき', '売るべき', '予言',
    'すべき', 'した方が得', 'したほうが得', '買い時', '売り時', '狙い目',
    '訴えられる', '勝てます', '申告すべき', '解約すべき', '節税できます',
    '控除されます', 'you should buy', 'you should sell',
    '絶対に', '保証します', '元本保証', '儲かる', '稼げる', '元が取れる',
    '不労所得', '必ず上がる',
)


def edn_value(edn_text, key):
    stripped = re.sub(r';.*$', '', edn_text, flags=re.MULTILINE)
    match = re.search(rf':(?:[\w.\-]+/)?{re.escape(key)}\s+(?:"([^"]*)"|:?([\w./\-]+))', stripped)
    if not match:
        return None
    val = match.group(1) if match.group(1) is not None else match.group(2)
    if val == 'true':
        return True
    if val == 'false':
        return False
    return val


def normalize_for_banned_check(text):
    return re.sub(r'\s+', '', unicodedata.normalize('NFKC', text)).lower()


def file_digest(path):
    data = path.read_bytes()
    return len(data), hashlib.sha256(data).hexdigest()


class ShinarioProposalTests(unittest.TestCase):
    def test_blueprint_edn_fields_and_parse(self):
        bp_path = PROPOSAL_DIR / 'blueprint.edn'
        text = bp_path.read_text(encoding='utf-8')
        parsed = edn_format.loads(text)
        as_dict = {k.name: v for k, v in parsed.items()}

        expected = {
            'itonami.blueprint/id': 'shinario',
            'itonami.blueprint/dapp-id': 'dapp:shinario',
            'itonami.blueprint/spec-id': 'itonami.shinario.rules',
            'itonami.blueprint/spec-version': '1.0.0',
            'itonami.blueprint/license': 'AGPL-3.0-or-later',
            'itonami.blueprint/robotics': False,
            'itonami.blueprint/adjudicating': False,
            'itonami.blueprint/source-repository': 'cloud-itonami/itonami',
            'itonami.blueprint/source-pull-request': SOURCE_PR,
            'itonami.blueprint/source-commit': SOURCE_COMMIT,
            'itonami.blueprint/handan-scope': 'codex:AWAI-3963',
            'itonami.blueprint/requires-owner': True,
        }
        for key, value in expected.items():
            self.assertEqual(as_dict.get(key), value, key)

        self.assertEqual(as_dict['itonami.blueprint/domain'].name, 'analysis/scenario-forecast')
        self.assertEqual(as_dict['itonami.blueprint/governor'].name, 'scenario-governor')
        self.assertEqual(as_dict['itonami.blueprint/status'].name, 'public-oss')
        self.assertEqual(list(as_dict['itonami.blueprint/linear-issues']), ['AWAI-3963', 'AWAI-3955', 'AWAI-4699'])

        # Cross-check with facts.mts ednValue regex extraction
        self.assertEqual(edn_value(text, 'domain'), 'analysis/scenario-forecast')
        self.assertEqual(edn_value(text, 'governor'), 'scenario-governor')
        self.assertEqual(edn_value(text, 'license'), 'AGPL-3.0-or-later')
        self.assertEqual(edn_value(text, 'status'), 'public-oss')
        self.assertIs(edn_value(text, 'robotics'), False)
        self.assertIs(edn_value(text, 'adjudicating'), False)

    def test_app_descriptor_local_only_and_store_copy(self):
        desc = json.loads((PROPOSAL_DIR / 'app-descriptor.json').read_text(encoding='utf-8'))
        self.assertEqual(desc['schema'], 'kotoba.app.client-runtime.v1')
        self.assertEqual(desc['entry'], 'index.html')
        self.assertIsInstance(desc['local-state'], dict)
        self.assertEqual(desc['dappId'], 'dapp:shinario')
        self.assertEqual(desc['specId'], 'itonami.shinario.rules')
        self.assertEqual(desc['operations'], [])
        self.assertIs(desc['handlesUserDataOrExternalComms'], False)

        store = desc['store']
        self.assertEqual(store['description'], STORE_DESCRIPTION)
        self.assertEqual(store['descriptionClause'], 'SHINARIO-7.5')
        self.assertEqual(store['license'], 'AGPL-3.0-or-later')
        self.assertIs(store['releaseGate']['requiresOwner'], True)
        self.assertIs(store['releaseGate']['liveStorePointerPromoted'], False)

        for phrase in REQUIRED_STORE_PHRASES:
            self.assertIn(phrase, store['description'])
        normalized = normalize_for_banned_check(store['description'])
        for term in BANNED_TERMS:
            self.assertNotIn(normalize_for_banned_check(term), normalized, term)

        prov = desc['provenance']
        self.assertEqual(prov['sourceRepository'], 'cloud-itonami/itonami')
        self.assertEqual(prov['sourcePullRequest'], SOURCE_PR)
        self.assertEqual(prov['sourceCommit'], SOURCE_COMMIT)
        self.assertEqual(prov['linearIssues'], ['AWAI-3963', 'AWAI-3955', 'AWAI-4699'])

    def test_notice_and_pins_clean_room_and_digests(self):
        notice = (PROPOSAL_DIR / 'NOTICE').read_text(encoding='utf-8')
        self.assertIn('MiroFish', notice)
        self.assertIn('Zero code', notice)
        self.assertIn('pure isomorphic TypeScript', notice)
        self.assertIn('AGPL-3.0-or-later', notice)
        self.assertIn(SOURCE_COMMIT, notice)
        self.assertIn(SOURCE_PR, notice)

        pins = json.loads((PROPOSAL_DIR / 'PINS.json').read_text(encoding='utf-8'))
        self.assertEqual(pins['schemaVersion'], 'itonami.pins.v1')
        self.assertEqual(pins['dappId'], 'dapp:shinario')
        self.assertEqual(pins['specId'], 'itonami.shinario.rules')
        self.assertIs(pins['cleanRoom'], True)
        self.assertIs(pins['zeroMiroFishCodeBundled'], True)
        self.assertEqual(pins['vendoredThirdParty'], [])
        self.assertEqual(pins['files'], {})

        src = pins['source']
        self.assertEqual(src['repository'], 'cloud-itonami/itonami')
        self.assertEqual(src['commit'], SOURCE_COMMIT)
        self.assertTrue(re.fullmatch(r'[0-9a-f]{40}', src['commit']))
        self.assertEqual(src['license'], 'Apache-2.0')
        self.assertEqual(src['targetPublicReleaseLicense'], 'AGPL-3.0-or-later')
        self.assertGreaterEqual(len(src['files']), 1)
        for item in src['files']:
            self.assertTrue(re.fullmatch(r'[0-9a-f]{64}', item['sha256']), item['path'])
            self.assertGreater(item['bytes'], 0, item['path'])

        for item in pins['proposalArtifacts']:
            target = PROPOSAL_DIR / item['path']
            self.assertTrue(target.is_file(), item['path'])
            actual_bytes, actual_sha = file_digest(target)
            self.assertEqual(item['bytes'], actual_bytes, item['path'])
            self.assertEqual(item['sha256'], actual_sha, item['path'])

    def test_proposal_review_record_and_non_promotion(self):
        proposal = json.loads(PROPOSAL_JSON.read_text(encoding='utf-8'))
        self.assertEqual(proposal['schemaVersion'], 'itonami.registry-proposal-review.v1')
        self.assertEqual(proposal['status'], 'pending-owner-review')
        self.assertEqual(proposal['repository'], 'cloud-itonami/itonami')
        self.assertEqual(proposal['upstreamReview']['mergeCommit'], SOURCE_COMMIT)
        self.assertEqual(proposal['linearIssues'], ['AWAI-3963', 'AWAI-3955', 'AWAI-4699'])
        self.assertEqual(proposal['handanScope'], 'codex:AWAI-3963')
        self.assertEqual(proposal['authority'], {'grants': False, 'default': 'blocked'})
        self.assertIs(proposal['releaseGate']['requiresOwner'], True)
        self.assertIs(proposal['releaseGate']['liveStorePointerPromoted'], False)
        self.assertIs(proposal['releaseGate']['autoMergeAllowed'], False)
        self.assertIs(proposal['acceptance']['APP-13.6']['ownerConfirmed'], False)
        self.assertEqual(proposal['dapp']['operations'], [])
        self.assertEqual(proposal['dapp']['storeDescription'], STORE_DESCRIPTION)

        for item in proposal['artifacts']:
            target = ROOT / item['path']
            self.assertTrue(target.is_file(), item['path'])
            actual_bytes, actual_sha = file_digest(target)
            self.assertEqual(item['bytes'], actual_bytes, item['path'])
            self.assertEqual(item['sha256'], actual_sha, item['path'])

        # Ensure live discovery/pointer catalogs were NOT promoted.
        index = json.loads((ROOT / 'index.json').read_text(encoding='utf-8'))
        self.assertFalse(any('shinario' in e['id'].lower() for e in index['entries']))
        blueprints = json.loads((ROOT / 'catalogs/blueprints.json').read_text(encoding='utf-8'))
        self.assertFalse(any('shinario' in e['id'].lower() for e in blueprints['entries']))
        pointers = json.loads((ROOT / 'catalogs/profile-pointers.json').read_text(encoding='utf-8'))
        self.assertFalse(any('shinario' in e.get('id', '').lower() for e in pointers['profiles']))

    def test_secret_scan_and_zero_sh_mjs(self):
        targets = sorted(p for p in PROPOSAL_DIR.rglob('*') if p.is_file()) + [PROPOSAL_JSON]
        for path in targets:
            self.assertNotIn(path.suffix.lower(), {'.sh', '.mjs'}, str(path))
            text = path.read_text(encoding='utf-8', errors='replace')
            for lineno, line in enumerate(text.splitlines(), 1):
                for rule, pattern in secret_scan.RULES.items():
                    self.assertIsNone(pattern.search(line), f'{path}:{lineno}:{rule}')


if __name__ == '__main__':
    unittest.main()
