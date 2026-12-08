import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Bot,
  MessageSquare,
  X,
  Send,
  RotateCcw,
  ArrowRight,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { useLanguage } from '@/src/lib/LanguageContext';
import { cn } from '@/src/lib/utils';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  isFallback?: boolean;
}

interface ChatbotWidgetProps {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
}

const MAX_INPUT_LENGTH = 500;

function renderFormattedText(text: string): React.ReactNode {
  const parts = text.split(/(\*\*(?:(?!\*\*).)+\*\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={index} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={index}>{part}</React.Fragment>;
  });
}

export function ChatbotWidget({ isOpen, onOpen, onClose }: ChatbotWidgetProps) {
  const { language, t } = useLanguage();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [failedPrompt, setFailedPrompt] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const launcherRef = useRef<HTMLButtonElement | null>(null);

  const suggestions: string[] = t('chatbot.suggestions');

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading, isOpen]);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        launcherRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const sendMessage = async (textToSend: string, isRetry = false) => {
    const trimmed = textToSend.trim().slice(0, MAX_INPUT_LENGTH);
    if (!trimmed || isLoading) return;

    setErrorMessage(null);
    setFailedPrompt(null);

    const historySnapshot = messages
      .filter((m) => !m.isFallback)
      .slice(-10)
      .map((m) => ({
        role: m.role,
        content: m.content,
      }));

    if (!isRetry) {
      const userMsg: ChatMessage = {
        id: `user-${Date.now()}`,
        role: 'user',
        content: trimmed,
      };
      setMessages((prev) => [...prev, userMsg]);
      setInput('');
    }

    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: historySnapshot,
          language,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data?.reply) {
        const msg =
          typeof data?.error === 'string' && data.error.length > 0
            ? data.error
            : t('chatbot.errorFallback');
        setErrorMessage(msg);
        setFailedPrompt(trimmed);
        return;
      }

      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: data.reply,
        isFallback: Boolean(data.fallback),
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch {
      const offlineNotice =
        language === 'it'
          ? 'L’assistente AI live non è al momento raggiungibile. Puoi scoprire i servizi di Christian (**Sviluppo Web**, **Chatbot AI**, **Automazione Aziendale**) e richiedere un preventivo tramite il modulo di contatto qui sotto o scrivendo a **christian.saccani99@gmail.com**.'
          : 'Live AI assistance cannot be reached right now. You can explore Christian’s services (**Web Development**, **AI Chatbots**, **Business Automation**) and request a quote using the contact form below or by emailing **christian.saccani99@gmail.com**.';
      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          content: offlineNotice,
          isFallback: true,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleQuoteNavigate = () => {
    onClose();
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Floating Chat Button (bottom-right) */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            ref={launcherRef}
            type="button"
            initial={{ opacity: 0, scale: 0.85, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 16 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onOpen}
            aria-label={t('chatbot.openLabel')}
            aria-expanded={isOpen}
            className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-[80] flex items-center gap-3 rounded-full bg-gradient-to-r from-cyan-500 to-indigo-500 text-slate-950 font-bold px-4 py-3.5 sm:px-5 sm:py-3.5 shadow-2xl shadow-cyan-500/25 border border-cyan-300/30 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
          >
            <MessageSquare size={20} strokeWidth={2.2} />
            <span className="text-xs uppercase tracking-wider hidden sm:inline whitespace-nowrap">
              {t('chatbot.name')}
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chatbot Dialog Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-modal="false"
            aria-label={t('chatbot.name')}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="fixed bottom-4 right-4 left-4 sm:left-auto sm:bottom-6 sm:right-6 sm:w-[410px] h-[min(78vh,600px)] z-[90] flex flex-col bg-slate-950/95 backdrop-blur-xl border border-slate-800 rounded-2xl shadow-2xl shadow-cyan-500/10 overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 bg-slate-900/80 border-b border-slate-800 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-500 flex items-center justify-center text-slate-950 shrink-0">
                  <Bot size={20} strokeWidth={2.2} />
                </div>
                <div className="min-w-0">
                  <h2 className="text-sm font-bold text-white tracking-tight truncate">
                    {t('chatbot.name')}
                  </h2>
                  <p className="text-[11px] text-cyan-400 font-medium truncate">
                    {t('chatbot.subtitle')}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  launcherRef.current?.focus();
                }}
                aria-label={t('chatbot.closeLabel')}
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <X size={18} />
              </button>
            </div>

            {/* Message History */}
            <div
              className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4"
              aria-live="polite"
            >
              {/* Welcome Message */}
              <div className="flex items-start gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-cyan-400 shrink-0 mt-0.5">
                  <Bot size={14} />
                </div>
                <div className="bg-slate-900/90 border border-slate-800 rounded-2xl rounded-tl-sm px-4 py-3 text-xs sm:text-[13px] text-slate-200 leading-relaxed max-w-[85%]">
                  {t('chatbot.welcome')}
                </div>
              </div>

              {/* Initial Suggestions */}
              {messages.length === 0 && (
                <div className="pl-9 flex flex-col gap-2 pt-1">
                  {suggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => sendMessage(suggestion)}
                      disabled={isLoading}
                      className="text-left text-xs text-slate-300 hover:text-white bg-slate-900/60 hover:bg-slate-800 border border-slate-800 hover:border-cyan-500/40 rounded-xl px-3.5 py-2.5 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 disabled:opacity-50"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}

              {/* Conversation Turns */}
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    'flex items-start gap-2.5',
                    msg.role === 'user' ? 'justify-end' : 'justify-start'
                  )}
                >
                  {msg.role === 'assistant' && (
                    <div className="w-7 h-7 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-cyan-400 shrink-0 mt-0.5">
                      <Bot size={14} />
                    </div>
                  )}
                  <div
                    className={cn(
                      'rounded-2xl px-4 py-3 text-xs sm:text-[13px] leading-relaxed whitespace-pre-wrap max-w-[85%]',
                      msg.role === 'user'
                        ? 'bg-cyan-500/15 border border-cyan-500/30 text-white rounded-tr-sm'
                        : 'bg-slate-900/90 border border-slate-800 text-slate-200 rounded-tl-sm'
                    )}
                  >
                    {msg.role === 'assistant' ? renderFormattedText(msg.content) : msg.content}
                    {msg.isFallback && (
                      <div className="mt-3 pt-2.5 border-t border-slate-800">
                        <button
                          type="button"
                          onClick={handleQuoteNavigate}
                          className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer"
                        >
                          {t('chatbot.quoteCta')}
                          <ArrowRight size={12} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {/* Loading Indicator */}
              {isLoading && (
                <div className="flex items-start gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-cyan-400 shrink-0 mt-0.5">
                    <Bot size={14} />
                  </div>
                  <div className="bg-slate-900/90 border border-slate-800 rounded-2xl rounded-tl-sm px-4 py-3 text-xs text-slate-400 flex items-center gap-2">
                    <Loader2 size={14} className="animate-spin text-cyan-400" />
                    <span>{t('chatbot.thinking')}</span>
                  </div>
                </div>
              )}

              {/* Error & Retry */}
              {errorMessage && (
                <div className="bg-red-950/40 border border-red-500/30 rounded-xl p-3.5 text-xs text-red-200 flex items-center justify-between gap-3">
                  <div className="flex items-start gap-2">
                    <AlertCircle size={15} className="text-red-400 shrink-0 mt-0.5" />
                    <span>{errorMessage}</span>
                  </div>
                  {failedPrompt && (
                    <button
                      type="button"
                      onClick={() => sendMessage(failedPrompt, true)}
                      disabled={isLoading}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-white font-semibold shrink-0 cursor-pointer transition-colors"
                    >
                      <RotateCcw size={12} />
                      {t('chatbot.retry')}
                    </button>
                  )}
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Quote Action + AI Notice */}
            <div className="px-4 py-2 bg-slate-900/60 border-t border-slate-800/80 flex items-center justify-between gap-2 shrink-0">
              <span className="text-[10px] text-slate-500 truncate">
                {t('chatbot.aiNotice')}
              </span>
              <button
                type="button"
                onClick={handleQuoteNavigate}
                className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded px-1.5 py-0.5"
              >
                {t('chatbot.quoteCta')}
                <ArrowRight size={12} />
              </button>
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleFormSubmit}
              className="p-3 bg-slate-950 border-t border-slate-800 flex items-center gap-2 shrink-0"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={MAX_INPUT_LENGTH}
                placeholder={t('chatbot.placeholder')}
                aria-label={t('chatbot.placeholder')}
                disabled={isLoading}
                className="flex-1 bg-slate-900 border border-slate-800 focus:border-cyan-500/60 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none transition-colors disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={isLoading || input.trim().length === 0}
                aria-label={t('chatbot.sendLabel')}
                className="p-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition-colors disabled:opacity-40 disabled:pointer-events-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
