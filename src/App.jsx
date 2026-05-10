import { useState, useCallback } from 'react';
import { ChatWindow } from './components/ChatWindow';
import { QueryInput } from './components/QueryInput';
import { DemoChips } from './components/DemoChips';
import { getConfidence } from './engine/confidence';
import { DEMO_RESPONSES, FALLBACK_RESPONSE } from './data/responses';

let messageIdCounter = 0;
function nextId() { return ++messageIdCounter; }

export default function App() {
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = useCallback((query) => {
    if (!query.trim() || isTyping) return;

    const userMessage = { id: nextId(), role: 'user', text: query };
    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);

    setTimeout(() => {
      const responseData = DEMO_RESPONSES[query] || FALLBACK_RESPONSE;
      const confidence = getConfidence(responseData.text);

      const aiMessage = {
        id: nextId(),
        role: 'ai',
        text: responseData.text,
        confidence,
      };

      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 900);
  }, [isTyping]);

  return (
    <div className="flex flex-col h-screen bg-[#F8F7F4]">

      <header className="px-6 py-4 bg-white border-b border-slate-200 flex items-center gap-3">
        <span className="text-xl">🛡️</span>
        <div>
          <h1 className="text-base font-semibold text-slate-800 leading-none">TrustLayer</h1>
          <p className="text-xs text-slate-400 mt-0.5">AI responses with calibrated trust signals</p>
        </div>
      </header>

      <div className="flex-1 overflow-hidden flex flex-col max-w-2xl w-full mx-auto">
        <ChatWindow messages={messages} isTyping={isTyping} />
        <DemoChips onSelect={handleSend} disabled={isTyping} />
        <QueryInput onSend={handleSend} disabled={isTyping} />
      </div>

    </div>
  );
}
