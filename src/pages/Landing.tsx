import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Mic, ShieldAlert, MapPin, Sparkles, Languages, HeartHandshake,
  ArrowRight, Ear, CheckCircle2, Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/app/ThemeToggle";

const PHRASES = ["Communicate Freely.", "Stay Safe Always.", "Never Alone."];

const Typewriter = () => {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [del, setDel] = useState(false);
  useEffect(() => {
    const phrase = PHRASES[i];
    const t = setTimeout(() => {
      if (!del) {
        setText(phrase.slice(0, text.length + 1));
        if (text.length + 1 === phrase.length) setTimeout(() => setDel(true), 1400);
      } else {
        setText(phrase.slice(0, text.length - 1));
        if (text.length - 1 === 0) { setDel(false); setI((p) => (p + 1) % PHRASES.length); }
      }
    }, del ? 40 : 70);
    return () => clearTimeout(t);
  }, [text, del, i]);
  return (
    <span className="text-gradient-primary">
      {text}
      <span className="inline-block w-[3px] h-[0.9em] bg-primary align-middle ml-1 animate-blink" />
    </span>
  );
};

const FEATURES = [
  { icon: Mic, title: "Voice-to-Speech", desc: "Speak instantly with natural text-to-speech in your language." },
  { icon: ShieldAlert, title: "Emergency SOS", desc: "One tap sends location and alerts to your loved ones." },
  { icon: MapPin, title: "Live Location", desc: "Real-time GPS tracking shared with trusted caretakers." },
  { icon: Sparkles, title: "AI Assistant", desc: "Smart suggestions and intent-aware quick replies." },
  { icon: Languages, title: "Multi-Language", desc: "English, Hindi and more — switch any time." },
  { icon: HeartHandshake, title: "Family Connect", desc: "Pair caretakers with a simple secure code." },
];

const STATS = [
  { v: "10,000+", l: "Users" },
  { v: "99.9%", l: "SOS Success" },
  { v: "15+", l: "Languages" },
  { v: "24/7", l: "Active" },
];

const STEPS = [
  { n: "01", t: "Sign up", d: "Pick your role — patient or caretaker — in seconds." },
  { n: "02", t: "Pair", d: "Link family with a private 6-digit code for live updates." },
  { n: "03", t: "Live safely", d: "Speak, alert and stay connected, everywhere you go." },
];

export default function Landing() {
  return (
    <div className="min-h-screen">
      {/* Nav */}
      <header className="sticky top-0 z-40 glass border-b border-border/50">
        <div className="container flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-display font-bold text-lg">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-patient text-primary-foreground shadow-glow">
              <Ear className="h-5 w-5" />
            </span>
            Deaf Aider
          </Link>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button asChild variant="ghost"><Link to="/login">Log in</Link></Button>
            <Button asChild className="bg-gradient-patient text-primary-foreground hover:opacity-90"><Link to="/register">Get started</Link></Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="container relative pt-16 pb-24 md:pt-28 md:pb-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs font-medium mb-6"
        >
          <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
          Built for accessibility, made for connection
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.05 }}
          className="font-display text-4xl md:text-7xl font-bold leading-[1.05] tracking-tight"
        >
          Give Voice to <br className="hidden md:block" />Every Moment.
        </motion.h1>
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
          className="mt-5 font-display text-2xl md:text-4xl font-semibold h-[1.4em]"
        >
          <Typewriter />
        </motion.div>
        <motion.p
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
          className="mt-6 max-w-2xl mx-auto text-base md:text-lg text-muted-foreground"
        >
          An assistive communication and emergency response platform for deaf and mute individuals — with a connected caretaker portal for the people who love them.
        </motion.p>

        {/* Role cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
          <motion.div whileHover={{ y: -6 }} className="group">
            <Link to="/login?role=patient" className="block rounded-3xl glass p-8 text-left shadow-elegant hover:glow-primary transition-shadow border-2 border-transparent hover:border-primary/40">
              <div className="flex items-center justify-between">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-patient text-primary-foreground shadow-glow">
                  <HeartHandshake className="h-7 w-7" />
                </span>
                <ArrowRight className="h-5 w-5 text-primary transition-transform group-hover:translate-x-1" />
              </div>
              <h3 className="mt-6 font-display text-2xl font-bold">I am a Patient</h3>
              <p className="mt-2 text-sm text-muted-foreground">Talk, alert and navigate the world with confidence.</p>
              <ul className="mt-4 space-y-1.5 text-sm">
                {["Voice & quick messages", "One-tap SOS", "Live family connection"].map(t => (
                  <li key={t} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-primary" />{t}</li>
                ))}
              </ul>
            </Link>
          </motion.div>
          <motion.div whileHover={{ y: -6 }} className="group">
            <Link to="/login?role=caretaker" className="block rounded-3xl glass p-8 text-left shadow-elegant hover:glow-caretaker transition-shadow border-2 border-transparent hover:border-caretaker/40">
              <div className="flex items-center justify-between">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-caretaker text-caretaker-foreground" style={{ boxShadow: "0 0 40px hsl(var(--caretaker) / 0.4)" }}>
                  <Users className="h-7 w-7" />
                </span>
                <ArrowRight className="h-5 w-5 text-caretaker transition-transform group-hover:translate-x-1" />
              </div>
              <h3 className="mt-6 font-display text-2xl font-bold">I am a Caretaker</h3>
              <p className="mt-2 text-sm text-muted-foreground">Stay close, stay informed, respond fast.</p>
              <ul className="mt-4 space-y-1.5 text-sm">
                {["Live alerts & SOS", "Patient locations", "Message history"].map(t => (
                  <li key={t} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-caretaker" />{t}</li>
                ))}
              </ul>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="container py-20 md:py-28">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-display text-3xl md:text-5xl font-bold">Designed around real needs</h2>
          <p className="mt-3 text-muted-foreground">A complete toolkit for safety, conversation and connection.</p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="rounded-2xl glass p-6 shadow-card hover:shadow-elegant transition-shadow"
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary">
                <f.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="container py-20">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-display text-3xl md:text-5xl font-bold">How it works</h2>
          <p className="mt-3 text-muted-foreground">Three steps to a safer, louder world.</p>
        </div>
        <div className="mt-14 grid md:grid-cols-3 gap-6 relative">
          {STEPS.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-2xl glass p-7 shadow-card relative"
            >
              <span className="font-display text-5xl font-bold text-gradient-primary">{s.n}</span>
              <h3 className="mt-3 font-display text-xl font-semibold">{s.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="container py-20">
        <div className="rounded-3xl glass shadow-elegant p-10 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {STATS.map((s) => (
            <div key={s.l}>
              <div className="font-display text-4xl md:text-5xl font-bold text-gradient-primary">{s.v}</div>
              <div className="mt-2 text-sm text-muted-foreground">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="container py-10 border-t border-border mt-10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <div>© {new Date().getFullYear()} Deaf Aider. Built with care.</div>
        <div className="flex items-center gap-3">
          <Link to="/login" className="hover:text-foreground">Login</Link>
          <Link to="/register" className="hover:text-foreground">Register</Link>
          <ThemeToggle />
        </div>
      </footer>
    </div>
  );
}
