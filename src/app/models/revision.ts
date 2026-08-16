/** A completed item queued to be folded back into the rotation. */
export interface RevisionEntry {
  readonly id: string;
  readonly planId: string;
  readonly rotationItemId: string;
  readonly addedAt: string;
}
