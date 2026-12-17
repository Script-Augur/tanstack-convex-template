// Fails unless the PR adds a changeset with a bump and a summary. Pending ones already on main don't count.
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { tmpdir } from 'node:os'

const base = `origin/${process.env.BASE ?? 'main'}`
const status = join(tmpdir(), 'changeset-status.json')

// changesets parses every pending file itself; an invalid bump fails here.
execFileSync(
  'pnpm',
  ['changeset', 'status', `--since=${base}`, `--output=${status}`],
  { stdio: 'inherit' }
)

const added = new Set(
  execFileSync('git', [
    'diff',
    '-z',
    '--name-only',
    '--diff-filter=A',
    `${base}...HEAD`,
    '--',
    '.changeset',
  ])
    .toString()
    .split('\0')
    .map(path => path.match(/^\.changeset\/([^/]+)\.md$/)?.[1])
    .filter(id => id && id !== 'README')
)

const { changesets } = JSON.parse(readFileSync(status, 'utf8'))
if (
  !changesets.some(
    c =>
      added.has(c.id) &&
      c.releases.some(r => r.type !== 'none') &&
      c.summary.trim()
  )
) {
  console.error(
    "::error::Add a changeset with a bump and a summary: run 'pnpm changeset'."
  )
  process.exit(1)
}
