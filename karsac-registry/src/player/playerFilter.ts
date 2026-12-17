/**
 * Player-visibility section filter. Standalone (no CLI/Ollama imports) so the
 * cloud player Lambda can bundle it. ask.ts re-exports these for the DM tooling.
 */

// ── DM section filtering ──────────────────────────────────────────────────────

export function isDmSectionTitle(title: string): boolean {
  return /^(DM[\s_-]?Only|Secrets|Future|Spoilers)\b/i.test(title.trim());
}

/**
 * Strip a leading YAML frontmatter block (--- ... ---). Frontmatter fields
 * like `summary` routinely state DM-only reveals outright and sit before any
 * `##` heading, so the heading-based filter below never sees them — this
 * removes them from the player-mode prompt entirely rather than risk leaking
 * them. Title/id are already supplied to the model separately by the caller.
 */
export function stripFrontmatter(content: string): string {
  const match = content.match(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/);
  return match ? content.slice(match[0].length) : content;
}

/** Remove DM-only sections from Markdown for player-mode context. */
export function filterPlayerContent(content: string): string {
  const lines = stripFrontmatter(content).split('\n');
  const out: string[] = [];
  let dmLevel = 0; // 0 = not in a DM section; >0 = the ## level of the active DM section

  for (const line of lines) {
    const headingMatch = line.match(/^(#{1,6})\s+(.*\S)/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const title = headingMatch[2];

      if (dmLevel > 0) {
        if (level <= dmLevel) {
          // Exiting the DM section; check whether the new heading is also DM-only
          if (isDmSectionTitle(title)) {
            dmLevel = level; // another DM section at same level
          } else {
            dmLevel = 0;
            out.push(line);
          }
        }
        // else: nested heading inside DM section — skip
      } else {
        if (isDmSectionTitle(title)) {
          dmLevel = level;
        } else {
          out.push(line);
        }
      }
    } else {
      if (dmLevel === 0) out.push(line);
    }
  }

  return out.join('\n').replace(/\n{3,}/g, '\n\n').trimEnd();
}

// ── Leak-containment helpers (used by the player bundle builder) ───────────────

/** Text that sits under DM headings (including nested headings). */
export function extractDmText(content: string): string {
  const lines = stripFrontmatter(content).split('\n');
  const dm: string[] = [];
  let dmLevel = 0;
  for (const line of lines) {
    const m = line.match(/^(#{1,6})\s+(.*\S)/);
    if (m) {
      const level = m[1].length;
      if (dmLevel > 0 && level <= dmLevel) dmLevel = 0;
      if (dmLevel === 0 && isDmSectionTitle(m[2])) dmLevel = level;
      continue;
    }
    if (dmLevel > 0) dm.push(line);
  }
  return dm.join('\n');
}

export const SHINGLE_WORDS = 8;

function words(text: string): string[] {
  return text.toLowerCase().match(/[a-z0-9']+/g) ?? [];
}

export function shingleSet(text: string, n = SHINGLE_WORDS): Set<string> {
  const w = words(text);
  const out = new Set<string>();
  for (let i = 0; i + n <= w.length; i++) out.add(w.slice(i, i + n).join(' '));
  return out;
}

/** First n-word phrase that appears in both `text` and `against`, or null. */
export function firstSharedPhrase(text: string, against: Set<string>, n = SHINGLE_WORDS): string | null {
  const w = words(text);
  for (let i = 0; i + n <= w.length; i++) {
    const s = w.slice(i, i + n).join(' ');
    if (against.has(s)) return s;
  }
  return null;
}
