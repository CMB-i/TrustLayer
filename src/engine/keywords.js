// ─── FROZEN — do not change without full team agreement ───

export const HEDGE_WORDS = [
  "may", "might", "could", "possibly", "perhaps",
  "some suggest", "generally", "it is believed",
  "in some cases", "arguably", "often", "unclear",
  "uncertain", "not fully understood", "debated"
];

export const DOMAIN_TRIGGERS = [
  // Medical
  "medical", "diagnosis", "symptoms", "dosage", "medication",
  "prescription", "treatment", "drug", "ibuprofen", "paracetamol",
  "surgery", "disease", "condition", "health",
  // Legal
  "legal", "lawsuit", "attorney", "liability", "court",
  "illegal", "law", "regulation", "contract",
  // Financial
  "financial", "invest", "stock", "crypto", "returns",
  "portfolio", "market", "trading", "funds", "savings",
  // Nutritional
  "nutritional", "diet", "supplement", "calorie", "vitamin"
];

export const SPECULATIVE_PATTERNS = [
  "in 2030", "in the future", "will become", "by next year",
  "i think", "i believe", "could potentially",
  "might become", "it's possible that", "may eventually",
  "projected to", "expected to", "forecast", "predicted"
];

export const SOURCE_SIGNALS = [
  "according to", "studies show", "research indicates",
  "published in", "source:", "https://", "http://",
  "cited by", "as reported by", "per the", "based on research",
  "scientists found", "data shows"
];
