"""Portable, standard-library structural and source-fidelity checks for the skill."""
from pathlib import Path
import re
import sys
import unittest

ROOT = Path(__file__).resolve().parents[3]
SKILL = ROOT / 'skills' / 'level-design-techniques'
CATALOG = ROOT / 'Level-Design-Catalog.md'

def entries(text):
    return [tuple(x.strip() for x in line.strip('|').split('|'))
            for line in text.splitlines() if re.match(r'\| \*\*\d{2} ·', line)]

class SkillContract(unittest.TestCase):
    def test_entrypoint_metadata_and_budget(self):
        text = (SKILL / 'SKILL.md').read_text(encoding='utf-8')
        front, body = text.split('---', 2)[1:]
        for field in ('name: level-design-techniques', 'license: MIT', 'author: LordRasier', 'version: "1.0.0"'):
            self.assertIn(field, front)
        description = re.search(r'^description: "([^\n]+)"$', front, re.M).group(1)
        self.assertLessEqual(len(description), 250)
        self.assertLess(len(body.split()), 650, 'Keep the entrypoint below the hard token budget')

    def test_reproduction_includes_reachability_and_separate_setup(self):
        entry = (SKILL / 'SKILL.md').read_text(encoding='utf-8').lower()
        for concept in ('test state', 'actual start', 'automatic triggers', 'unreachable',
                        'separate test setup', 'unknown'):
            with self.subTest(concept=concept):
                self.assertIn(concept, entry)

    def test_exact_catalog_rows_and_distinct_checks(self):
        expected = entries(CATALOG.read_text(encoding='utf-8'))
        actual = []
        for path in sorted((SKILL / 'references').glob('techniques-*.md')):
            actual.extend(entries(path.read_text(encoding='utf-8')))
        self.assertEqual(55, len(expected))
        self.assertEqual(expected, actual, 'Preserve every ID, name, priority, adaptation, check and source')
        self.assertEqual(55, len({row[4] for row in actual}))

    def test_local_links_resolve_inside_portable_skill(self):
        files = list(SKILL.rglob('*.md'))
        self.assertGreater(len(files), 10)
        for path in files:
            for link in re.findall(r'\]\(([^)]+)\)', path.read_text(encoding='utf-8')):
                if re.match(r'https?://', link):
                    continue
                target = (path.parent / link.split('#')[0]).resolve()
                self.assertTrue(target.is_relative_to(SKILL.resolve()), f'Nonportable {path}: {link}')
                self.assertTrue(target.is_file(), f'Broken link {path}: {link}')

    def test_open_archetypes_and_boundaries(self):
        archetypes = (SKILL / 'references/archetypes.md').read_text(encoding='utf-8')
        original = (ROOT / 'Thematic-Level-Design.md').read_text(encoding='utf-8')
        self.assertEqual(re.findall(r'^### A\d\d · .+', original, re.M), re.findall(r'^### A\d\d · .+', archetypes, re.M))
        boundaries = (SKILL / 'references/ownership.md').read_text(encoding='utf-8')
        for owner in ('level-design', 'movement-physics', 'dash-mechanics', 'speed-in-motion', 'camera-techniques', 'camera-systems', 'enemy-telegraphs'):
            self.assertIn(owner, boundaries)
        self.assertIn('not a closed list', archetypes)

    def test_planning_example_and_evidence_contract(self):
        text = (SKILL / 'references/forest-house.md').read_text(encoding='utf-8')
        for concept in ('planning example', 'not implemented', 'return', 'visibility', 'last reversible', 'hypothesis'):
            self.assertIn(concept, text)
        method = (SKILL / 'references/method.md').read_text(encoding='utf-8')
        for concept in ('Existing level', 'New level', 'Unlisted', '2D', '3D', 'competing explanation'):
            self.assertIn(concept, method)

if __name__ == '__main__':
    unittest.main(verbosity=2)
