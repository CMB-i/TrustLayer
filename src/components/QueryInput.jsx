import { useState } from 'react';
import { Button } from '@/components/ui/button';

export function QueryInput({ onSend, disabled }) {
  const [value, setValue] = useState('');

  function handleSend() {
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setValue('');
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  return (
    <div className="flex gap-2 p-4 border-t border-slate-200 bg-white">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Ask anything..."
        disabled={disabled}
        className="
          flex-1 px-4 py-2 rounded-xl border border-slate-200
          bg-slate-50 text-sm text-slate-800
          placeholder:text-slate-400
          focus:outline-none focus:ring-2 focus:ring-slate-300
          disabled:opacity-50
        "
      />
      <Button
        onClick={handleSend}
        disabled={!value.trim() || disabled}
        className="rounded-xl px-5 bg-slate-800 hover:bg-slate-700 text-white text-sm"
      >
        Send
      </Button>
    </div>
  );
}
