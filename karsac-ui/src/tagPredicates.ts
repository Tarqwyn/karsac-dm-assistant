export const TAG_PREDICATES = ['about', 'mentions'] as const
export type TagPredicate = typeof TAG_PREDICATES[number]
