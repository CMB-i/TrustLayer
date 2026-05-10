import { HEDGE_WORDS, DOMAIN_TRIGGERS, SPECULATIVE_PATTERNS, SOURCE_SIGNALS } from './keywords.js';

export function getConfidence(responseText) {
  const text = responseText.toLowerCase();

  const hasSource = SOURCE_SIGNALS.some(s => text.includes(s));
  const hasDomain = DOMAIN_TRIGGERS.some(d => text.includes(d));
  const hasHedge = HEDGE_WORDS.some(w => text.includes(w));
  const isSpeculative = SPECULATIVE_PATTERNS.some(p => text.includes(p));

  // Rule order matters — most restrictive first
  if (isSpeculative) {
    return {
      level: "low",
      label: "Uncertain — inference heavy",
      basis: "Response contains speculative or future-facing reasoning"
    };
  }

  if (hasDomain && !hasSource) {
    return {
      level: "medium",
      label: "Verification recommended",
      basis: "Sensitive domain detected — verify with a qualified source"
    };
  }

  if (hasHedge && !hasSource) {
    return {
      level: "medium",
      label: "Verification recommended",
      basis: "Uncertain language detected — no cited sources found"
    };
  }

  if (hasSource) {
    return {
      level: "high",
      label: "High verification confidence",
      basis: "Response references identifiable sources"
    };
  }

  return {
    level: "high",
    label: "High verification confidence",
    basis: "Factual claim with low ambiguity detected"
  };
}
