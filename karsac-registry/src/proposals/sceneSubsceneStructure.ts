import { extractBulletLines, cleanInlineMarkdown } from './renderers/markdownHelpers.js'

export interface ProposedSubscene {
  id: string
  label: string
  order: number
  summary?: string
  purpose?: string
  location?: string
  pressure?: string
  choices?: string[]
  clues?: string[]
  failure?: string
  exitState?: string
  beats?: string[]
  facts?: string[]
  handouts?: string[]
}

const SUBSCENE_HEADING = /^###\s+Subscene\s+([\d.]+)\s+[—-]\s+(.+)$/m

function extractSubsceneBlocks(body: string): string[] {
  return [...body.matchAll(/###\s+Subscene\s+[\d.]+\s+[—-][\s\S]*?(?=\n###\s+Subscene\s+[\d.]+\s+[—-]|\n##\s|\s*$)/g)]
    .map((match) => match[0].trim())
}

function getField(block: string, field: string): string {
  const match = block.match(new RegExp(`\\*\\*${field}:\\*\\*\\s*([\\s\\S]*?)(?=\\n\\*\\*[A-Za-z][\\w ]*:\\*\\*|\\n####\\s|\\n###\\s|$)`, 'i'))
  return cleanInlineMarkdown(match?.[1]?.trim() ?? '')
}

function getListField(block: string, field: string): string[] {
  const match = block.match(new RegExp(`\\*\\*${field}:\\*\\*\\s*([\\s\\S]*?)(?=\\n\\*\\*[A-Za-z][\\w ]*:\\*\\*|\\n####\\s|\\n###\\s|$)`, 'i'))
  return extractBulletLines(match?.[1] ?? '')
}

function getSubHeadingListField(block: string, field: string): string[] {
  const match = block.match(new RegExp(`####\\s+${field}\\s*\\n([\\s\\S]*?)(?=\\n####\\s|\\n###\\s|$)`, 'i'))
  return extractBulletLines(match?.[1] ?? '')
}

function parseSubsceneBlock(block: string, index: number): ProposedSubscene {
  const heading = block.match(SUBSCENE_HEADING)
  const headingNumber = heading?.[1] ?? `${index + 1}`
  const label = cleanInlineMarkdown(heading?.[2] ?? `Subscene ${headingNumber}`)

  const orderField = getField(block, 'Order')
  const order = orderField && /^\d+$/.test(orderField) ? Number(orderField) : index + 1

  const subscene: ProposedSubscene = {
    id: `subscene-${headingNumber.replace(/\./g, '-')}`,
    label,
    order,
  }

  const summary = getField(block, 'Summary')
  const purpose = getField(block, 'Purpose')
  const location = getField(block, 'Location')
  const pressure = getField(block, 'Pressure')
  const failure = getField(block, 'Failure')
  const exitState = getField(block, 'Exit State')
  const choices = getListField(block, 'Choices')
  const clues = getListField(block, 'Clues')
  const beats = getSubHeadingListField(block, 'Beats')
  const facts = getSubHeadingListField(block, 'Facts')
  const handouts = getSubHeadingListField(block, 'Handouts')

  if (summary) subscene.summary = summary
  if (purpose) subscene.purpose = purpose
  if (location) subscene.location = location
  if (pressure) subscene.pressure = pressure
  if (failure) subscene.failure = failure
  if (exitState) subscene.exitState = exitState
  if (choices.length > 0) subscene.choices = choices
  if (clues.length > 0) subscene.clues = clues
  if (beats.length > 0) subscene.beats = beats
  if (facts.length > 0) subscene.facts = facts
  if (handouts.length > 0) subscene.handouts = handouts

  return subscene
}

export function extractProposedSubscenes(body: string): ProposedSubscene[] {
  return extractSubsceneBlocks(body).map(parseSubsceneBlock)
}
