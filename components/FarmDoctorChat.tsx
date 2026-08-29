import React, { useState, useEffect, useRef } from 'react';
import { ChatMessage, DiagnosisResult, LanguageCode } from '../types';
import { TRANSLATIONS } from '../utils/translations';
import { askFarmDoctor } from '../services/geminiService';
import { speakText, startListening, stopSpeaking } from '../utils/speech';
import { useTranslation } from '../context/TranslationContext';

interface FarmDoctorChatProps {
  lang: LanguageCode;
  lastDiagnosis: DiagnosisResult | null;
  isOpenAsModal?: boolean;
  onCloseModal?: () => void;
}

export const FarmDoctorChat: React.FC<FarmDoctorChatProps> = ({
  lang,
  lastDiagnosis,
  isOpenAsModal = false,
  onCloseModal
}) => {
  const { t, lang: contextLang } = useTranslation();
  const activeLang = contextLang || lang;
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: `${t.appName} ${t.mod3Title}${t.mod3Highlight}. ${t.mod3Desc}`,
      timestamp: new Date(),
      suggestedActions: [
        t.mod3Q1,
        t.mod3Q2,
        t.mod3Q3,
        t.mod3Q4
      ]
    }
  ]);

  useEffect(() => {
    setMessages(prev => prev.map(m => m.id === 'welcome' ? {
      ...m,
      text: `${t.appName} ${t.mod3Title}${t.mod3Highlight}. ${t.mod3Desc}`,
      suggestedActions: [
        t.mod3Q1,
        t.mod3Q2,
        t.mod3Q3,
        t.mod3Q4
      ]
    } : m));
  }, [activeLang, t]);

  const [input, setInput] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [isListening, setIsListening] = useState<boolean>(false);
  const [isSpeakingId, setIsSpeakingId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      const { reply, suggestedActions } = await askFarmDoctor(
        query,
        messages.map(m => ({ sender: m.sender, text: m.text })),
        activeLang,
        lastDiagnosis
      );

      const botMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: 'bot',
        text: reply,
        timestamp: new Date(),
        suggestedActions
      };

      setMessages(prev => [...prev, botMsg]);
      // Auto-speak in active language
      speakText(reply, activeLang);
      setIsSpeakingId(botMsg.id);
      setTimeout(() => setIsSpeakingId(null), 12000);
    } catch (err) {
      console.error(err);
      const errorMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        sender: 'bot',
        text: t.errorChatDb || "I am having trouble connecting to the agricultural database. Please check your internet or try again shortly.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleVoiceToggle = () => {
    if (isListening) {
      setIsListening(false);
      return;
    }

    setIsListening(true);
    const stopFn = startListening(
      activeLang,
      (transcript) => {
        setIsListening(false);
        handleSend(transcript);
      },
      (err) => {
        console.warn(err);
        setIsListening(false);
      },
      () => setIsListening(false)
    );
  };

  const handleSpeakToggle = (msg: ChatMessage) => {
    if (isSpeakingId === msg.id) {
      stopSpeaking();
      setIsSpeakingId(null);
    } else {
      speakText(msg.text, activeLang);
      setIsSpeakingId(msg.id);
      setTimeout(() => setIsSpeakingId(null), 12000);
    }
  };

  const containerClasses = isOpenAsModal
    ? "fixed inset-0 bg-stone-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-fadeIn"
    : "max-w-4xl mx-auto space-y-6";

  const contentBoxClasses = isOpenAsModal
    ? "bg-stone-900 border border-stone-700 rounded-3xl shadow-2xl w-full max-w-2xl h-[85vh] flex flex-col text-white overflow-hidden"
    : "bg-white rounded-3xl shadow-xl border border-stone-200 h-[750px] flex flex-col overflow-hidden";

  return (
    <div className={containerClasses}>
      <div className={contentBoxClasses}>
        {/* Header */}
        <div className="bg-gradient-to-r from-stone-900 via-teal-950 to-stone-900 text-white p-5 border-b border-stone-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-tr from-teal-500 to-emerald-400 p-2.5 rounded-2xl shadow-md flex items-center justify-center">
              <i className="fa-solid fa-user-doctor text-stone-900 text-xl"></i>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-black text-lg">{t.chatHeaderTitle || "AgroBATMAN AI Farm Doctor"}</h3>
                <span className="bg-teal-500/20 text-teal-300 text-[10px] font-bold px-2 py-0.5 rounded-full border border-teal-500/30">
                  GEMINI 3.6 PRO
                </span>
              </div>
              <p className="text-stone-300 text-xs">
                {lastDiagnosis ? `${t.activeCaseLabel || "Active Case"}: ${lastDiagnosis.species} (${lastDiagnosis.condition})` : (t.chatHeaderSub || "Ask about crops, livestock, organic prescriptions & vaccinations")}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {lastDiagnosis && (
              <span className="hidden sm:inline bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 text-[11px] font-bold px-2.5 py-1 rounded-xl">
                🧠 {t.contextSyncedBadge || "Context Synced"}
              </span>
            )}
            {isOpenAsModal && onCloseModal && (
              <button onClick={onCloseModal} className="text-stone-400 hover:text-white p-1">
                <i className="fa-solid fa-times text-xl"></i>
              </button>
            )}
          </div>
        </div>

        {/* Message Feed */}
        <div className="flex-grow overflow-y-auto p-6 space-y-4 bg-stone-50/50">
          {messages.map((m) => {
            const isUser = m.sender === 'user';
            return (
              <div key={m.id} className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} space-y-2`}>
                <div className={`max-w-[85%] rounded-2xl p-4 shadow-sm ${
                  isUser 
                    ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-br-none' 
                    : 'bg-white text-stone-800 border border-stone-200 rounded-bl-none'
                }`}>
                  <div className="flex items-center justify-between gap-4 mb-1 border-b border-current/10 pb-1">
                    <span className={`text-[10px] font-bold uppercase tracking-wider ${isUser ? 'text-emerald-100' : 'text-teal-700'}`}>
                      {isUser ? (t.chatUserSender || '🚜 Farmer Query') : (t.chatBotSender || '🩺 AgroBATMAN Consultant')}
                    </span>
                    {!isUser && (
                      <button 
                        onClick={() => handleSpeakToggle(m)}
                        className={`text-xs p-1 rounded hover:bg-stone-100 transition-colors ${isSpeakingId === m.id ? 'text-red-600 animate-pulse font-bold' : 'text-stone-400 hover:text-stone-700'}`}
                        title="Read aloud"
                      >
                        <i className={`fa-solid ${isSpeakingId === m.id ? 'fa-volume-xmark' : 'fa-volume-high'}`}></i>
                      </button>
                    )}
                  </div>
                  
                  <p className="text-xs sm:text-sm leading-relaxed whitespace-pre-line">{m.text}</p>
                </div>

                {/* Suggested Action Chips */}
                {!isUser && m.suggestedActions && m.suggestedActions.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 max-w-[90%] pl-1">
                    {m.suggestedActions.map((act, i) => (
                      <button
                        key={i}
                        onClick={() => handleSend(act)}
                        className="bg-teal-50 hover:bg-teal-100 text-teal-900 border border-teal-200/80 text-[11px] font-semibold px-3 py-1.5 rounded-xl transition-all shadow-2xs hover:scale-[1.02] text-left flex items-center gap-1.5"
                      >
                        <i className="fa-solid fa-sparkles text-teal-600"></i>
                        <span>{act}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          {loading && (
            <div className="flex items-start gap-3">
              <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-sm flex items-center gap-3">
                <div className="animate-spin rounded-full h-5 w-5 border-2 border-teal-600 border-t-transparent"></div>
                <span className="text-xs font-bold text-stone-600 animate-pulse">{t.chatReviewing || "AgroBATMAN is reviewing farm data & organic protocols..."}</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Voice & Text Input Bar */}
        <div className="p-4 bg-white border-t border-stone-200 flex items-center gap-3">
          <button
            type="button"
            onClick={handleVoiceToggle}
            className={`p-3.5 rounded-2xl font-bold text-xs transition-all flex items-center justify-center flex-shrink-0 shadow-md ${
              isListening
                ? 'bg-red-600 text-white animate-pulse shadow-red-500/40'
                : 'bg-stone-100 hover:bg-stone-200 text-stone-700 border border-stone-300'
            }`}
            title="Speak your question"
          >
            <i className={`fa-solid ${isListening ? 'fa-microphone-slash text-base' : 'fa-microphone text-base text-teal-600'}`}></i>
          </button>

          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={isListening ? (t.chatListening || "Listening to your voice... speak now") : t.mod3Placeholder}
            disabled={loading}
            className="flex-grow bg-stone-100 border border-stone-300 rounded-2xl px-4 py-3 text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-teal-500 text-stone-800 disabled:opacity-50"
          />

          <button
            onClick={() => handleSend()}
            disabled={!input.trim() || loading}
            className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold px-6 py-3.5 rounded-2xl shadow-lg hover:shadow-teal-900/30 transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2 text-xs sm:text-sm"
          >
            <span>{t.mod3Send}</span>
            <i className="fa-solid fa-paper-plane"></i>
          </button>
        </div>
      </div>
    </div>
  );
};
