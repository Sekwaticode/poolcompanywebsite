/**
 * Shared motion tokens for ImageCompare. Springs are time-defined
 * (visualDuration + bounce) so they can be passed straight to Motion as a
 * transition, or converted to stiffness/damping by the component.
 */
export const motionTokens = {
  spring: {
    /** Quick, near-critically damped: divider moves and hand-offs. */
    snappy: { type: "spring" as const, visualDuration: 0.32, bounce: 0.08 },
    /** Slightly softer, with a touch of bounce: shape changes and the quarter turn. */
    morph: { type: "spring" as const, visualDuration: 0.45, bounce: 0.18 },
  },
};
