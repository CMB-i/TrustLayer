import { useState } from 'react';
import { PastePanel } from './components/PastePanel';
import { AnalysisPanel } from './components/AnalysisPanel';
import { getConfidence, getConfidenceTrace } from './engine/confidence';

function splitSentences(text) {
  return text
    .split(/(?<=[.!?])(?!\d)\s+(?=[A-Z])/)
    .map(s => s.trim())
    .filter(s => s.length > 0);
}

export default function App() {
  const [input, setInput] = useState('');
  const [sentences, setSentences] = useState([]);
  const [overallConfidence, setOverallConfidence] = useState(null);
  const [trace, setTrace] = useState(null);

  function handleAnalyse(text) {
    const t = text || input;
    if (!t.trim()) return;
    const chunks = splitSentences(t);
    setSentences(chunks.map(s => ({ text: s, confidence: getConfidence(s) })));
    setOverallConfidence(getConfidence(t));
    setTrace(getConfidenceTrace(t));
  }

  function handleDemoSelect(responseText) {
    setInput(responseText);
    handleAnalyse(responseText);
  }

  return (
    <div className="flex flex-col h-screen bg-[#F8F7F4]">
      <header className="px-8 py-4 bg-white border-b border-slate-200 flex items-center gap-3">
        <span className="text-xl">🛡️</span>
        <div>
          <h1 className="text-base font-semibold text-slate-800 leading-none">TrustLayer</h1>
          <p className="text-xs text-slate-400 mt-0.5">AI responses with calibrated trust signals</p>
        </div>
      </header>

      <div className="flex-1 overflow-hidden flex w-full">
        <div className="w-[40%] border-r border-slate-200 overflow-y-auto">
          <PastePanel
            value={input}
            onChange={setInput}
            onAnalyse={handleAnalyse}
            onDemoSelect={handleDemoSelect}
          />
        </div>
        <div className="w-[60%] overflow-y-auto">
          <AnalysisPanel
            sentences={sentences}
            overallConfidence={overallConfidence}
            trace={trace}
          />
        </div>
      </div>
    </div>
  );
}
