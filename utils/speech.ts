import { LanguageCode } from '../types';

const SPEECH_LANG_CODES: Record<LanguageCode, string> = {
  en: 'en-IN',
  hi: 'hi-IN',
  te: 'te-IN',
  ta: 'ta-IN',
  kn: 'kn-IN',
  mr: 'mr-IN'
};

export function speakText(text: string, lang: LanguageCode = 'en'): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return;
  }
  
  // Stop any ongoing speech
  window.speechSynthesis.cancel();
  
  // Clean markdown or emojis from text for better TTS
  const cleanText = text
    .replace(/[*#`_~[\]()]/g, '')
    .replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g, '') // remove emojis
    .slice(0, 300); // limit speech length for snappiness

  const utterance = new SpeechSynthesisUtterance(cleanText);
  utterance.lang = SPEECH_LANG_CODES[lang] || 'en-US';
  utterance.rate = 0.95; // slightly slower for clarity
  utterance.pitch = 1.0;

  // Try to find a matching native voice
  const voices = window.speechSynthesis.getVoices();
  const targetLangPrefix = SPEECH_LANG_CODES[lang].split('-')[0];
  const matchingVoice = voices.find(v => v.lang.startsWith(targetLangPrefix));
  if (matchingVoice) {
    utterance.voice = matchingVoice;
  }

  window.speechSynthesis.speak(utterance);
}

export function stopSpeaking(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function startListening(
  lang: LanguageCode,
  onResult: (transcript: string) => void,
  onError?: (err: string) => void,
  onEnd?: () => void
): () => void {
  if (typeof window === 'undefined') return () => {};

  const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
  if (!SpeechRecognition) {
    if (onError) onError("Voice recognition is not supported in this browser. Please try Google Chrome or Edge.");
    return () => {};
  }

  const recognition = new SpeechRecognition();
  recognition.lang = SPEECH_LANG_CODES[lang] || 'en-US';
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  recognition.onresult = (event: any) => {
    const transcript = event.results[0]?.[0]?.transcript;
    if (transcript) {
      onResult(transcript);
    }
  };

  recognition.onerror = (event: any) => {
    console.warn("Speech recognition error:", event.error);
    if (onError && event.error !== 'no-speech') {
      onError(`Voice error: ${event.error}`);
    }
  };

  recognition.onend = () => {
    if (onEnd) onEnd();
  };

  try {
    recognition.start();
  } catch (e) {
    console.error(e);
  }

  return () => {
    try {
      recognition.stop();
    } catch (e) {
      // ignore if already stopped
    }
  };
}
