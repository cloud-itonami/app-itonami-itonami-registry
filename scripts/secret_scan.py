"""Refuse credentials in published file copies (AWAI-4161, ADR-0093).

Scans the files the registry republishes verbatim: profiles/*/substance and absorbed/. A finding
names the path, line and rule, never the matched text. There is no allowlist: a finding is
removed (and the credential revoked), not excused.
"""
import re

RULES = {
    'private-key': re.compile(r'-----BEGIN [A-Z ]*PRIVATE KEY'),
    'github-token': re.compile(r'\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,})'),
    'llm-api-key': re.compile(r'\bsk-(?:ant-|proj-|or-)?[A-Za-z0-9_-]{32,}'),
    'aws-access-key': re.compile(r'\b(?:AKIA|ASIA)[0-9A-Z]{16}\b'),
    'linear-api-key': re.compile(r'\blin_(?:api|oauth)_[A-Za-z0-9]{20,}'),
    'slack-token': re.compile(r'\bxox[abprs]-[0-9A-Za-z-]{20,}'),
}


def findings(root):
    """(path, line number, rule id) of every credential-shaped string."""
    files = sorted(root.glob('profiles/*/substance/**/*')) + sorted(root.glob('absorbed/**/*'))
    for path in files:
        if not path.is_file():
            continue
        for number, line in enumerate(path.read_text(errors='replace').splitlines(), 1):
            for rule, pattern in RULES.items():
                if pattern.search(line):
                    yield path.relative_to(root).as_posix(), number, rule


def check(root):
    found = list(findings(root))
    if found:
        raise ValueError(f'Credential-shaped text in published files: {found[:5]}')
