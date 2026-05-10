import { ConfidenceBadge } from './ConfidenceBadge';

export function MessageBubble({ message }) {
  const isUser = message.role === 'user';

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
      <div className={`max-w-[80%] ${isUser ? 'order-2' : 'order-1'}`}>

        <p className={`text-xs font-medium mb-1 ${isUser ? 'text-right text-slate-400' : 'text-left text-slate-500'}`}>
          {isUser ? 'You' : 'TrustLayer AI'}
        </p>

        <div
          className={`
            px-4 py-3 rounded-2xl text-sm leading-relaxed
            ${isUser
              ? 'bg-slate-800 text-white rounded-tr-sm'
              : 'bg-white text-slate-800 rounded-tl-sm shadow-sm border border-slate-100'
            }
          `}
        >
          {message.text}
        </div>

        {!isUser && message.confidence && (
          <ConfidenceBadge confidence={message.confidence} />
        )}

      </div>
    </div>
  );
}
