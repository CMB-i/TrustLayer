import { ConfidenceBadge } from './ConfidenceBadge';

const HIGHLIGHT = {
  high:   'bg-[#C8EDE0]',
  medium: 'bg-[#FAE9C2]',
  low:    'bg-[#E5E3DC]',
};

export function AnalysisPanel({ sentences, overallConfidence }) {
  const isEmpty = sentences.length === 0;

  return (
    <div className="flex flex-col h-full p-6 gap-4 border-l border-slate-200">
      <p className="text-sm font-semibold text-slate-700">Analysis</p>

      {isEmpty ? (
        <div className="flex-1 flex items-center justify-center">
          <p className="text-sm text-slate-400">Your analysis will appear here</p>
        </div>
      ) : (
        <>
          <ConfidenceBadge confidence={overallConfidence} />

          <div className="flex-1 overflow-y-auto text-sm text-slate-800 leading-relaxed">
            {sentences.map((s, i) => (
              <span
                key={i}
                className={`relative group inline cursor-default rounded px-0.5 ${HIGHLIGHT[s.confidence.level]}`}
              >
                {s.text}
                {/* Hover tooltip */}
                <span className="
                  pointer-events-none absolute bottom-full left-0 mb-1 z-10
                  w-56 px-2 py-1.5 rounded-lg shadow-md
                  bg-slate-800 text-white text-xs leading-snug
                  opacity-0 group-hover:opacity-100 transition-opacity duration-150
                ">
                  {s.confidence.basis}
                </span>
              </span>
            ))}
          </div>

          {/* Legend */}
          <div className="flex gap-3 pt-2 border-t border-slate-100">
            {[
              { level: 'high',   label: 'High',   color: 'bg-[#C8EDE0]' },
              { level: 'medium', label: 'Medium', color: 'bg-[#FAE9C2]' },
              { level: 'low',    label: 'Low',    color: 'bg-[#E5E3DC]' },
            ].map((item) => (
              <div key={item.level} className="flex items-center gap-1.5">
                <span className={`w-3 h-3 rounded-sm ${item.color}`} />
                <span className="text-xs text-slate-500">{item.label}</span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
