import { useEffect, useRef, useState } from 'react';
import { Lock, LogIn, ArrowDown } from 'lucide-react';
import ChatMessage from './ChatMessage';
import ChatInput from './ChatInput';
import QuickActions from './QuickActions';
import ThreeAiOrb from './ThreeAiOrb';
import OrbAvatar from './OrbAvatar';

export default function ChatWindow({ chat, go, isAuthenticated, onOpenAuth }) {
  const scrollContainerRef = useRef(null);
  const [showScrollDown, setShowScrollDown] = useState(false);

  const scrollToBottom = (behavior = 'smooth') => {
    const el = scrollContainerRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior });
  };

  // Auto-scroll to latest message whenever new messages or loading state change
  useEffect(() => {
    const timer = setTimeout(() => scrollToBottom('smooth'), 60);
    return () => clearTimeout(timer);
  }, [chat.messages, chat.loading]);

  const handleScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    setShowScrollDown(distanceFromBottom > 140);
  };

  const safeMessages = Array.isArray(chat?.messages) ? chat.messages : [];
  const lastBotMessage = [...safeMessages].reverse().find(m => m?.role === 'bot');

  const handlePickSuggestion = (query) => {
    if (!isAuthenticated) {
      if (onOpenAuth) onOpenAuth();
      return;
    }
    chat.send(query);
  };

  const handleSendMessage = (text) => {
    if (!isAuthenticated) {
      if (onOpenAuth) onOpenAuth();
      return;
    }
    chat.send(text);
  };

  return (
    <div className="flex flex-col h-full w-full min-h-0 bg-[#F8FAFC] dark:bg-slate-950 transition-colors overflow-hidden relative">
      {/* Premium Full-Screen Chat Header with Live 3D Orb */}
      <div className="shrink-0 px-4 sm:px-6 py-2.5 border-b border-slate-200/80 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-11 h-11 shrink-0 flex items-center justify-center">
            <ThreeAiOrb size={44} state={chat.loading ? 'thinking' : 'hover'} enableLookAt={true} />
          </div>
          <div className="min-w-0">
            <h2 className="text-sm sm:text-base font-extrabold font-display text-slate-900 dark:text-white truncate">
              Student Helpdesk Assistant
            </h2>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
              {chat.loading ? 'Thinking through your enquiry...' : 'Programmes, fees, scholarships, hostels & admissions'}
            </p>
          </div>
        </div>
      </div>

      {/* Scrollable conversation history - Left-biased alignment for professional conversational layout */}
      <div
        ref={scrollContainerRef}
        onScroll={handleScroll}
        className="flex-1 min-h-0 overflow-y-auto px-4 sm:px-6 py-6 scrollbar-thin space-y-4"
        role="log"
        aria-live="polite"
      >
        <div className="w-full max-w-4xl mr-auto space-y-4 pb-8 pl-0 sm:pl-1 lg:pl-3">
          {safeMessages.map((m) => (
            <ChatMessage
              key={m.id}
              m={m}
              sessionId={chat?.cid}
              onRetry={(x) => handleSendMessage(x?.text || '')}
              onContact={() => go && go('contact')}
            />
          ))}

          {/* Suggested follow-up chips */}
          {Array.isArray(lastBotMessage?.suggestions) && lastBotMessage.suggestions.length > 0 && !chat.loading && (
            <QuickActions items={lastBotMessage.suggestions} onPick={handlePickSuggestion} />
          )}

          {/* Premium Thinking Process Indicator */}
          {chat.loading && (
            <div className="flex items-start gap-3 animate-fade-in">
              <div className="shrink-0 mt-1">
                <OrbAvatar size={34} className="animate-pulse" />
              </div>
              <div className="rounded-2xl rounded-tl-sm bg-white dark:bg-slate-900 border border-orange-200/80 dark:border-orange-900/50 px-4 py-3 text-xs shadow-sm space-y-1.5 max-w-sm">
                <div className="flex items-center gap-2 font-bold text-slate-800 dark:text-slate-100">
                  <span>Thinking</span>
                  <span className="flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="dot h-1.5 w-1.5 rounded-full bg-orange-500 inline-block animate-pulse"
                        style={{ animationDelay: `${i * 0.2}s` }}
                      />
                    ))}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Analyzing question &amp; matching LPU records...
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Jump to latest floating button */}
      {showScrollDown && (
        <button
          type="button"
          onClick={() => scrollToBottom('smooth')}
          className="absolute bottom-24 right-5 z-20 inline-flex items-center gap-1.5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 shadow-md hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors cursor-pointer"
          aria-label="Scroll to latest message"
        >
          <ArrowDown size={13} className="text-orange-500" />
          <span>Latest</span>
        </button>
      )}

      {/* Input area fixed at bottom of chat panel */}
      <div className="shrink-0 z-10 border-t border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-lg">
        {!isAuthenticated ? (
          <div className="p-3 sm:p-4">
            <div className="mx-auto max-w-4xl flex flex-col sm:flex-row items-center justify-between gap-3 p-3 rounded-2xl bg-orange-50/70 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-900/40">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-xl bg-orange-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Lock size={16} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <span>Student Login Required to Chat with AI</span>
                    <span className="px-1.5 py-0.2 rounded text-[9px] uppercase tracking-wider bg-orange-100 dark:bg-orange-900/60 text-orange-700 dark:text-orange-300 font-extrabold">Required</span>
                  </h4>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                    Verify your email with a 6-digit OTP to start chatting and receive verified counselling.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onOpenAuth}
                className="shrink-0 w-full sm:w-auto px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer active:scale-95"
              >
                <LogIn size={13} />
                <span>Verify Email &amp; Chat</span>
              </button>
            </div>
          </div>
        ) : (
          <ChatInput onSend={handleSendMessage} disabled={chat.loading} />
        )}
      </div>
    </div>
  );
}
