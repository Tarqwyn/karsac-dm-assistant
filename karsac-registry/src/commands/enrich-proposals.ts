import { readdirSync, readFileSync, writeFileSync, statSync } from 'fs'
import { resolve, join } from 'path'
import matter from 'gray-matter'
import { PROPOSALS_ROOT, PLANNING_ROOT } from '../paths.js'
import { enrichmentAdditions } from '../proposals/enrichRelated.js'
import type { ProposalFrontmatter } from '../proposals/proposalTypes.js'

function findProposalFiles(dir: string): string[] {
  const files: string[] = []
  try {
    for (const entry of readdirSync(dir)) {
      const full = join(dir, entry)
      if (statSync(full).isDirectory()) {
        files.push(...findProposalFiles(full))
      } else if (entry.endsWith('.proposed.md') || entry.endsWith('.md')) {
        files.push(full)
      }
    }
  } catch {
    // dir may not exist
  }
  return files
}

function isProposalFile(fm: Record<string, unknown>): boolean {
  return typeof fm.proposal_type === 'string' && typeof fm.related === 'object' && fm.related !== null
}

function runEnrich(roots: string[]): void {
  const files = roots.flatMap(findProposalFiles)
  let checked = 0
  let enriched = 0
  let unchanged = 0

  for (const filePath of files) {
    const raw = readFileSync(filePath, { encoding: 'utf-8' })
    const parsed = matter(raw)
    if (!isProposalFile(parsed.data)) continue

    checked++
    const fm = parsed.data as ProposalFrontmatter
    const additions = enrichmentAdditions(parsed.content, fm.related)

    if (Object.keys(additions).length === 0) {
      unchanged++
      continue
    }

    // Merge additions into related
    const updatedRelated = { ...fm.related }
    for (const [key, ids] of Object.entries(additions) as [keyof typeof updatedRelated, string[]][]) {
      const existing = updatedRelated[key]
      updatedRelated[key] = [...(Array.isArray(existing) ? existing : []), ...ids] as string[]
    }

    // Write back using gray-matter stringify to preserve body
    const updatedFm = { ...fm, related: updatedRelated }
    const updatedContent = matter.stringify(parsed.content, updatedFm as unknown as Record<string, unknown>)
    writeFileSync(filePath, updatedContent, { encoding: 'utf-8' })

    enriched++
    const rel = filePath.replace(resolve(PROPOSALS_ROOT, '..', '..'), '')
    process.stdout.write(`  enriched ${rel}\n`)
    for (const [key, ids] of Object.entries(additions)) {
      process.stdout.write(`    +${key}: ${(ids as string[]).join(', ')}\n`)
    }
  }

  process.stdout.write(`\nDone. ${checked} proposals checked, ${enriched} enriched, ${unchanged} already complete.\n`)
}

const roots = [PROPOSALS_ROOT, PLANNING_ROOT]
process.stdout.write(`Scanning proposals in:\n  ${roots.join('\n  ')}\n\n`)
runEnrich(roots)
