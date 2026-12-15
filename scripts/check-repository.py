"""Fail before publishing when essential application files disappear."""
from pathlib import Path

required = [
    'app/layout.tsx', 'app/[[...slug]]/page.tsx', 'src/App.tsx',
    'src/components/SiteShell.tsx', 'src/components/HomePage.tsx',
    'src/engine/metrics.ts', 'src/storage/progress.ts', 'package-lock.json',
    'src/stable-typing.css', 'app/sitemap.ts', 'app/robots.ts',
    'app/professionals/page.tsx', 'app/language-revival/page.tsx',
    'src/features/revival/testContent.json', 'src/features/localized/pacificContent.ts',
    'public/certificate-flow.js', 'public/ads.txt', 'wrangler.jsonc',
    'scripts/audit-seo.py', 'tests/typing-viewport.test.tsx',
]
missing = [path for path in required if not Path(path).is_file()]
if missing:
    raise SystemExit('Repository integrity check failed. Missing essential files: ' + ', '.join(missing))
if len(list(Path('src').rglob('*.ts*'))) < 80 or len(list(Path('tests').glob('*.test.*'))) < 30:
    raise SystemExit('Repository integrity check failed: unexpectedly small source/test tree. Review deletions before deployment.')
print('Repository integrity check passed')
