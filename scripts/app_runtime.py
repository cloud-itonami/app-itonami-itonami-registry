"""App client runtime per repository (catalogs/app-runtime.json, KOTOBA-159).

Registry entries (catalogs/blueprints.json, catalogs/profile-pointers.json) carry
`runtime` and `handlesUserDataOrExternalComms` copied from this catalog. A repository
with no record is `unknown` for both.
"""
import hashlib
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
RUNTIME_FILE = 'catalogs/app-runtime.json'
UNKNOWN = {'runtime': 'unknown', 'handlesUserDataOrExternalComms': 'unknown'}


def load(root=ROOT):
    path = Path(root) / RUNTIME_FILE
    if not path.exists():
        return {'repositories': {}, 'trustedPageV1Baseline': {'repositories': []}}
    return json.loads(path.read_text())


def fields(doc, repository):
    """The two fields an entry for `repository` must carry."""
    rec = doc['repositories'].get(repository)
    if rec is None:
        return dict(UNKNOWN)
    return {'runtime': rec['runtime'], 'handlesUserDataOrExternalComms': rec['handlesUserDataOrExternalComms']}


def record_digest(rec):
    """Identity of one record in statusOmittedBaseline (AWAI-4161)."""
    return hashlib.sha256(json.dumps(rec, sort_keys=True, separators=(',', ':')).encode()).hexdigest()[:16]


def check_records(doc):
    """AWAI-4161: a record states its status unless it is an unchanged record from before the
    status was mandatory, its basis is a documented one, and `false` is never derived from the
    guest alone or from no assessment at all."""
    omitted = doc['statusOmittedBaseline']['records']
    for repository, rec in doc['repositories'].items():
        if not doc['basis'].get(rec['basis'], '').strip():
            raise ValueError(f'Unknown app runtime basis: {repository}')
        if 'status' not in rec and omitted.get(repository) != record_digest(rec):
            raise ValueError(f'App runtime status is required for a new or revised record (AWAI-4161): {repository}')
        scope = rec.get('assessmentScope')
        if scope == 'guest-only' and rec['handlesUserDataOrExternalComms'] is False:
            raise ValueError(f'A guest-only assessment cannot establish handlesUserDataOrExternalComms false (AWAI-4161): {repository}')
        if scope == 'unassessed' and rec['handlesUserDataOrExternalComms'] != 'unknown':
            raise ValueError(f'An unassessed record must be unknown (AWAI-4161): {repository}')
    stale = sorted(r for r in omitted if 'status' in doc['repositories'].get(r, {'status': None}))
    if stale:
        raise ValueError(f'Remove records that are gone or have a status from statusOmittedBaseline: {stale[:5]}')
