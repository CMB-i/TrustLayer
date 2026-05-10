import { DEMO_RESPONSES } from '../data/responses';

const DEMO_BUTTONS = [
  { label: "Try: Boiling point", key: "What is the boiling point of water at sea level?" },
  { label: "Try: Ibuprofen dosage", key: "What is the recommended dosage of ibuprofen for adults?" },
  { label: "Try: Remote work 2030", key: "Will remote work still be popular in 2030?" },
];

export function PastePanel({ value, onChange, onAnalyse }) {
  return (
    <div className="flex flex-col h-full p-6 gap-3">
      <label className="text-sm font-semibold text-slate-700">
        Paste any AI response
      </label>

      {/* Demo buttons — above the textarea */}
      <div className="flex flex-col gap-1.5">
        {DEMO_BUTTONS.map((btn) => (
          <button
            key={btn.key}
            onClick={() => onChange(DEMO_RESPONSES[btn.key].text)}
            className="
              w-full py-1.5 px-3 rounded-lg border border-slate-200
              bg-white text-xs text-slate-600
              hover:border-slate-400 hover:text-slate-800
              transition-all duration-150 text-left
            "
          >
            {btn.label}
          </button>
        ))}
      </div>

      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Paste an AI-generated response here..."
        className="
          flex-1 w-full px-4 py-3 rounded-xl border border-slate-200
          bg-slate-50 text-sm text-slate-800 leading-relaxed
          placeholder:text-slate-400 resize-none
          focus:outline-none focus:ring-2 focus:ring-slate-300
          max-h-64
        "
      />

      <button
        onClick={onAnalyse}
        disabled={!value.trim()}
        className="
          w-full py-2.5 rounded-xl bg-slate-800 text-white text-sm font-medium
          hover:bg-slate-700 transition-colors
          disabled:opacity-40 disabled:cursor-not-allowed
        "
      >
        Analyse
      </button>
    </div>
  );
}
