import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Send, Sparkles, Volume2, Languages, Mic } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { MicButton } from "@/components/app/MicButton";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { useSpeech } from "@/hooks/useSpeech";
import { speak } from "@/utils/speak";
import { detectIntent } from "@/utils/intentDetection";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { getAIResponse } from "@/utils/llmBridge";
import { uid, formatTime } from "@/utils/formatters";
import type { MessageItem } from "@/types";
import { cn } from "@/lib/utils";

const QUICK = [
  "I need help",
  "I am hungry",
  "Call a doctor",
  "I am in pain",
  "Where is the bathroom?",
  "I need water",
  "I am okay",
  "Call my family",
];

const intentColor = (i: string) =>
  i === "emergency" ? "bg-sos/15 text-sos border-sos/30"
  : i === "communication" ? "bg-primary/15 text-primary border-primary/30"
  : "bg-caretaker/15 text-caretaker border-caretaker/30";

export default function Dashboard() {
  const [lang, setLang] = useState<"en-US" | "hi-IN">("en-US");
  const { isListening, transcript, supported, start, stop, setTranscript } = useSpeech(lang);
  const [text, setText] = useState("");
  const [rate, setRate] = useState(1);
  const [volume, setVolume] = useState(1);
  const [messages, setMessages] = useLocalStorage<MessageItem[]>("deafAider_messages", []);
  const [aiInput, setAiInput] = useState("");
  const [aiReply, setAiReply] = useState("");
  const [aiTyping, setAiTyping] = useState(false);

  useEffect(() => { if (transcript) setText(transcript); }, [transcript]);

  const intent = useMemo(() => (text ? detectIntent(text).intent : null), [text]);

  const sendSpeak = async () => {
    if (!text.trim()) return;
    await speak(text, { lang, rate, volume });
    const i = detectIntent(text).intent;
    setMessages([{ id: uid(), timestamp: Date.now(), text, intent: i, lang, direction: "out" }, ...messages].slice(0, 50));
    setText("");
    setTranscript("");
  };

  const sendAi = async () => {
    if (!aiInput.trim()) return;
    setAiTyping(true);
    setAiReply("");
    const r = await getAIResponse(aiInput);
    setAiReply(r);
    setAiTyping(false);
  };

  return (
    <AppShell>
      <div className="md:pl-44">
        <header className="mb-6">
          <h1 className="font-display text-3xl font-bold">Speak your mind</h1>
          <p className="text-muted-foreground">Tap the mic, type, or pick a quick message.</p>
        </header>

        <div className="grid lg:grid-cols-5 gap-6">
          {/* LEFT */}
          <section className="lg:col-span-3 space-y-6">
            <div className="rounded-3xl glass shadow-card p-8">
              <div className="flex flex-col items-center">
                {supported ? (
                  <MicButton isListening={isListening} onClick={() => (isListening ? stop() : start())} />
                ) : (
                  <div className="text-sm text-muted-foreground flex items-center gap-2"><Mic className="h-4 w-4" /> Speech recognition not supported. Type instead.</div>
                )}
                <p className="mt-3 text-sm text-muted-foreground">
                  {isListening ? "Listening…" : "Tap the mic to start"}
                </p>
              </div>
              {intent && (
                <div className="mt-5 flex justify-center">
                  <span className={cn("rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wider", intentColor(intent))}>
                    {intent}
                  </span>
                </div>
              )}
              <Textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="What do you want to say?"
                className="mt-5 min-h-32 text-lg" />

              <div className="mt-4 grid sm:grid-cols-3 gap-3 items-center">
                <Select value={lang} onValueChange={(v: "en-US" | "hi-IN") => setLang(v)}>
                  <SelectTrigger><Languages className="h-4 w-4 mr-2" /><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en-US">English</SelectItem>
                    <SelectItem value="hi-IN">Hindi</SelectItem>
                  </SelectContent>
                </Select>
                <div className="flex items-center gap-2 text-xs text-muted-foreground"><Volume2 className="h-4 w-4" /> Rate
                  <Slider min={0.5} max={2} step={0.1} value={[rate]} onValueChange={(v) => setRate(v[0])} />
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">Volume
                  <Slider min={0} max={1} step={0.1} value={[volume]} onValueChange={(v) => setVolume(v[0])} />
                </div>
              </div>

              <Button onClick={sendSpeak} className="mt-5 w-full bg-gradient-patient text-primary-foreground hover:opacity-90 h-14 text-lg">
                <Volume2 className="h-5 w-5 mr-2" /> Speak
              </Button>
            </div>

            <div className="rounded-3xl glass shadow-card p-6">
              <h3 className="font-display text-lg font-semibold mb-3">Recent messages</h3>
              {messages.length === 0 && <p className="text-sm text-muted-foreground">No messages yet — your spoken phrases will appear here.</p>}
              <ul className="space-y-2 max-h-72 overflow-auto pr-1">
                {messages.slice(0, 10).map(m => (
                  <li key={m.id} className="rounded-2xl bg-card border border-border px-4 py-3 flex items-start justify-between gap-3">
                    <div>
                      <div className="text-sm">{m.text}</div>
                      <div className="text-xs text-muted-foreground">{formatTime(m.timestamp)} • {m.lang}</div>
                    </div>
                    <span className={cn("rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase", intentColor(m.intent))}>{m.intent}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* RIGHT */}
          <section className="lg:col-span-2 space-y-6">
            <div className="rounded-3xl glass shadow-card p-6">
              <h3 className="font-display text-lg font-semibold mb-3">Quick messages</h3>
              <div className="grid grid-cols-2 gap-2.5">
                {QUICK.map((q) => (
                  <motion.button key={q} whileTap={{ scale: 0.96 }}
                    onClick={() => speak(q, { lang, rate, volume })}
                    className="rounded-2xl bg-card hover:bg-muted border border-border px-3 py-3 text-sm text-left font-medium shadow-sm transition-colors">
                    {q}
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="rounded-3xl glass shadow-card p-6">
              <h3 className="font-display text-lg font-semibold flex items-center gap-2 mb-3"><Sparkles className="h-5 w-5 text-gold" /> AI Assistant</h3>
              <div className="rounded-2xl bg-card border border-border p-3 min-h-24 text-sm">
                {aiTyping ? (
                  <span className="inline-flex gap-1 text-muted-foreground">
                    <span className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce" />
                    <span className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce [animation-delay:0.15s]" />
                    <span className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce [animation-delay:0.3s]" />
                  </span>
                ) : aiReply ? aiReply : <span className="text-muted-foreground">Ask anything — I'll suggest a reply.</span>}
              </div>
              <div className="mt-3 flex gap-2">
                <input value={aiInput} onChange={(e) => setAiInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && sendAi()}
                  placeholder="e.g. I need help finding a doctor"
                  className="flex-1 rounded-xl border border-border bg-background px-3 text-sm h-10" />
                <Button onClick={sendAi} size="icon" className="bg-gradient-patient text-primary-foreground"><Send className="h-4 w-4" /></Button>
              </div>
              {aiReply && (
                <Button variant="outline" size="sm" className="mt-2 w-full" onClick={() => speak(aiReply, { lang, rate, volume })}>
                  <Volume2 className="h-4 w-4 mr-2" /> Speak this reply
                </Button>
              )}
            </div>
          </section>
        </div>
      </div>
    </AppShell>
  );
}
