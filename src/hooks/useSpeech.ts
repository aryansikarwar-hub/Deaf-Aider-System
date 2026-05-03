import { useEffect, useRef, useState, useCallback } from "react";

export function useSpeech(lang: string = "en-US") {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [supported, setSupported] = useState(true);
  const recogRef = useRef<any>(null);

  useEffect(() => {
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) { setSupported(false); return; }
    const r = new SR();
    r.continuous = false;
    r.interimResults = true;
    r.lang = lang;
    r.onresult = (e: any) => {
      let text = "";
      for (let i = e.resultIndex; i < e.results.length; i++) text += e.results[i][0].transcript;
      setTranscript(text);
    };
    r.onend = () => setIsListening(false);
    r.onerror = () => setIsListening(false);
    recogRef.current = r;
  }, [lang]);

  const start = useCallback(() => {
    if (!recogRef.current) return;
    setTranscript("");
    try { recogRef.current.start(); setIsListening(true); } catch {}
  }, []);
  const stop = useCallback(() => {
    try { recogRef.current?.stop(); } catch {}
    setIsListening(false);
  }, []);

  return { isListening, transcript, supported, start, stop, setTranscript };
}
