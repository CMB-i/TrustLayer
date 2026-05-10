import { useState } from 'react';
import { PastePanel } from './components/PastePanel';
import { AnalysisPanel } from './components/AnalysisPanel';
import { getConfidence } from './engine/confidence';

function splitSentences(text) {
  return (text.match(/(?<!\d)[.!?]+(?!\d)\s*/g, '') 
    ? text.split(/(?<=[.!?])(?!\d)\s+(?=[A-Z])/)
    : [text]
  ).map(s => s.trim()).filter(s => s.length > 0);
}

export default function App() {
  const [input, setInput] = useState('');
  const [sentences, setSentences] = useState([]);
  const [overallConfidence, setOverallConfidence] = useState(null);

  function handleAnalyse() {
    if (!input.trim()) return;
    const chunks = splitSentences(input);
    setSentences(chunks.map(text => ({ text, confidence: getConfidence(text) })));
    setOverallConfidence(getConfidence(input));
  }

  return (
    <div className="flex flex-col h-screen bg-[#F8F7F4]">

      <header className="px-6 py-4 bg-white border-b border-slate-200 flex items-center gap-3">
        <span className="text-xl">🛡️</span>
        <div>
          <h1 className="text-base font-semibold text-slate-800 leading-none">TrustLayer</h1>
          <p className="text-xs text-slate-400 mt-0.5">AI responses with calibrated trust signals</p>
        </div>
      </header>

      <div className="flex-1 overflow-hidden grid grid-cols-2 max-w-5xl w-full mx-auto">
        <PastePanel value={input} onChange={setInput} onAnalyse={handleAnalyse} />
        <AnalysisPanel sentences={sentences} overallConfidence={overallConfidence} />
      </div>

    </div>
  );
}
