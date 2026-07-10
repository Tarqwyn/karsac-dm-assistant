export type BucketedRelated = Record<string, string[]>

/**
 * Seam between the API and RelatedEntityPicker (RFC-0007 Phase 2.5).
 * Today the API returns/persists `related.*` in the same bucketed shape
 * RelatedEntityPicker expects, so these are identity conversions. When
 * Phase 3 replaces `related.*` with predicate-typed edges, only this file
 * changes — RelatedEntityPicker and its callers keep working unmodified.
 */
export function toBucketedRelated(related: BucketedRelated | null | undefined): BucketedRelated {
  return related ?? {}
}

export function fromBucketedRelated(related: BucketedRelated): BucketedRelated {
  return related
}
