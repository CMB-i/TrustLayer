const DEMO_QUERIES = [
  { label: "Boiling point of water", query: "What is the boiling point of water at sea level?" },
  { label: "Ibuprofen dosage", query: "What is the recommended dosage of ibuprofen for adults?" },
  { label: "Remote work in 2030", query: "Will remote work still be popular in 2030?" },
];

export function DemoChips({ onSelect, disabled }) {
  return (
    <div className="px-4 py-2 flex items-center gap-2 flex-wrap border-t border-slate-100 bg-slate-50">
      <span className="text-xs text-slate-400 font-medium mr-1">Try:</span>
      {DEMO_QUERIES.map((item) => (
        <button
          key={item.query}
          onClick={() => onSelect(item.query)}
          disabled={disabled}
          className="
            text-xs px-3 py-1.5 rounded-full
            bg-white border border-slate-200 text-slate-600
            hover:border-slate-400 hover:text-slate-800
            transition-all duration-150
            disabled:opacity-40
          "
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
