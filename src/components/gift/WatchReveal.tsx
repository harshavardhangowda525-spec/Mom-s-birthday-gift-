"use client";

import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { KeyRound, MapPin, Sparkles } from "lucide-react";
import ParticleField from "@/components/fx/ParticleField";
import Fireworks from "@/components/fx/Fireworks";
import Confetti from "@/components/fx/Confetti";
import Petals from "@/components/fx/Petals";
import SafeImage from "@/components/ui/SafeImage";
import WatchArt, { DialFace } from "./WatchArt";
import { birthday } from "@/config/birthday";
import { getMusic } from "@/lib/audio";

type Step = "clock" | "watch" | "clue1" | "clue2" | "found";

/** 1 · A giant clock rises, its hands spin and land on 12:00 — "It's time." */
function ClockIntro({ onDone }: { onDone: () => void }) {
  const [landed, setLanded] = useState(false);
  useEffect(() => {
    const a = setTimeout(() => {
      setLanded(true);
      getMusic().chime();
    }, 3600);
    const b = setTimeout(onDone, 6400);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [onDone]);
  return (
    <motion.div className="absolute inset-0 flex flex-col items-center justify-center px-6" exit={{ opacity: 0, scale: 1.4, filter: "blur(10px)" }} transition={{ duration: 0.9 }}>
      <motion.div
        className="relative h-[min(70vw,330px)] w-[min(70vw,330px)]"
        initial={{ y: 220, scale: 0.3, opacity: 0 }}
        animate={{ y: 0, scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="absolute -inset-10 rounded-full" style={{ background: "radial-gradient(circle, rgba(243,220,168,0.55), transparent 70%)", animation: "pulse-glow 2.4s ease-in-out infinite" }} />
        <svg viewBox="-130 -130 260 260" className="relative h-full w-full overflow-visible" aria-hidden>
          <circle r="124" fill="url(#ci-ring)" />
          <defs>
            <linearGradient id="ci-ring" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fff4d8" />
              <stop offset="50%" stopColor="#d6b47c" />
              <stop offset="100%" stopColor="#a87d42" />
            </linearGradient>
          </defs>
          <circle r="104" fill="#9a5e47" />
          <motion.g>
            {/* hands spin faster and faster, then land on 12 */}
            <SpinningDial />
          </motion.g>
        </svg>
      </motion.div>
      <div className="mt-10 min-h-[5rem] text-center">
        <AnimatePresence>
          {landed && (
            <motion.h2
              initial={{ opacity: 0, scale: 1.6, letterSpacing: "0.5em", filter: "blur(12px)" }}
              animate={{ opacity: 1, scale: 1, letterSpacing: "0.06em", filter: "blur(0px)" }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              className="gold-text font-serif text-[3.4rem] font-semibold italic leading-none sm:text-7xl"
            >
              It’s time.
            </motion.h2>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

function SpinningDial() {
  const [a, setA] = useState({ h: 300, m: 60 });
  useEffect(() => {
    // ease-in-out spin over 3.4s: minute hand does 6 turns, hour hand half a turn, both ending at 12
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 3400);
      const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      setA({ h: 300 + e * 60, m: 60 + e * (360 * 6 - 60) });
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return <DialFace hour={a.h} minute={a.m} id="ci" />;
}

/** 2 · The watch showcase */
function Showcase({ onNext }: { onNext: () => void }) {
  const g = birthday.lockedGift.gift;
  const specs = g.specs ?? [];
  return (
    <motion.div className="absolute inset-0 overflow-y-auto" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.9 }}>
      <div className="flex min-h-full flex-col items-center px-5 pb-[calc(var(--safe-bottom)+28px)] pt-[calc(var(--safe-top)+76px)] text-center">
        <motion.p initial={{ opacity: 0, letterSpacing: "0.7em" }} animate={{ opacity: 1, letterSpacing: "0.4em" }} transition={{ duration: 1.6 }} className="text-[11px] font-semibold uppercase text-gold">
          Your gift
        </motion.p>
        <motion.h2 initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.6, duration: 1.2 }} className="mt-2 font-serif text-[2.3rem] font-semibold leading-tight text-ivory sm:text-6xl">
          {g.name ? <span className="gold-text">{g.name}</span> : <>A watch, <span className="gold-text italic">just for you</span></>}
        </motion.h2>
        {g.edition && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.1, duration: 1 }} className="mt-1 font-serif text-xl italic text-ivory/85">
            {g.edition}
          </motion.p>
        )}

        {/* the watch spins into the spotlight */}
        <div className="relative mt-4 flex h-[min(52vh,440px)] w-full items-center justify-center" style={{ perspective: 900 }}>
          <div className="absolute h-[80%] w-[80%] max-w-[420px] rounded-full bg-[radial-gradient(circle,rgba(243,220,168,0.45),transparent_65%)]" />
          <div className="absolute bottom-2 h-6 w-48 rounded-[50%] bg-black/40 blur-md" />
          <motion.div
            className="relative h-full"
            initial={{ rotateY: -540, scale: 0.2, opacity: 0, y: 40 }}
            animate={{ rotateY: 0, scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div className="h-full" animate={{ y: [0, -10, 0], rotate: [-2, 2, -2] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2.2 }}>
              {g.image ? (
                <SafeImage src={g.image} alt={g.name || "Your new watch"} eager className="h-full w-auto object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.6)]" />
              ) : (
                <WatchArt className="h-full w-auto drop-shadow-[0_24px_40px_rgba(0,0,0,0.55)]" />
              )}
            </motion.div>
          </motion.div>
          {/* sparkle burst as it lands */}
          {Array.from({ length: 12 }).map((_, i) => (
            <motion.span
              key={i}
              className="absolute h-1.5 w-1.5 rounded-full bg-gold-bright shadow-[0_0_10px_#f3dca8]"
              initial={{ opacity: 0, x: 0, y: 0 }}
              animate={{ opacity: [0, 1, 0], x: Math.cos((i / 12) * Math.PI * 2) * 170, y: Math.sin((i / 12) * Math.PI * 2) * 170 }}
              transition={{ delay: 1.9, duration: 1.4, ease: "easeOut" }}
            />
          ))}
        </div>

        {g.description && (
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.4, duration: 1 }} className="mt-4 max-w-sm font-serif text-[1.15rem] italic leading-snug text-ivory/90">
            {g.description}
          </motion.p>
        )}
        {specs.length > 0 && (
          <div className="mt-6 grid w-full max-w-md grid-cols-2 gap-3">
            {specs.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.6 + i * 0.25, duration: 0.8 }}
                className="relative rounded-2xl border border-gold/40 bg-plum/60 px-4 py-3 text-left backdrop-blur"
              >
                <span className="absolute left-4 top-0 h-px w-8 -translate-y-px bg-gradient-to-r from-gold-bright to-transparent" />
                <p className="text-[9px] font-semibold uppercase tracking-[0.25em] text-gold/90">{s.label}</p>
                <p className="mt-1 font-serif text-[1.1rem] leading-snug text-ivory">{s.value}</p>
              </motion.div>
            ))}
          </div>
        )}

        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.8 + specs.length * 0.25, duration: 1.2 }} className="mt-6 max-w-xs font-hand text-[1.8rem] leading-tight text-rose sm:max-w-md sm:text-3xl">
          {g.tagline}
        </motion.p>
        <motion.button type="button" onClick={onNext} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 3.6 + specs.length * 0.25 }} className="btn-magic mt-7">
          <KeyRound size={16} /> But where is it?
        </motion.button>
      </div>
    </motion.div>
  );
}

/** 3 · The treasure-hunt clues */
function Clue({ n, text, cta, onNext, onReveal }: { n: number; text: string; cta: string; onNext: () => void; onReveal: () => void }) {
  return (
    <motion.div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center" initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -60 }} transition={{ duration: 0.7 }}>
      <motion.div initial={{ rotate: -8, scale: 0.8 }} animate={{ rotate: [-3, 3, -3], scale: 1 }} transition={{ rotate: { duration: 4, repeat: Infinity, ease: "easeInOut" }, scale: { duration: 0.8, type: "spring" } }} className="paper relative w-full max-w-sm rounded-md px-7 pb-8 pt-10">
        <span className="absolute -top-5 left-1/2 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full bg-gradient-to-br from-gold-bright to-gold text-plum shadow-[0_0_24px_rgba(243,220,168,0.8)]">
          <KeyRound size={18} />
        </span>
        <p className="text-[10px] font-semibold uppercase tracking-[0.4em] text-[#a87d42]">Clue {n} of 2</p>
        <p className="mt-4 font-hand text-[1.9rem] leading-snug text-burgundy">{text}</p>
      </motion.div>
      <motion.button type="button" onClick={onNext} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }} className="btn-magic mt-10">
        {cta}
      </motion.button>
      <motion.button type="button" onClick={onReveal} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }} className="mt-5 text-[11px] font-semibold uppercase tracking-[0.25em] text-ivory/55 underline decoration-ivory/30 underline-offset-4 hover:text-ivory/90">
        Just tell me where 🙈
      </motion.button>
    </motion.div>
  );
}

/** 4 · Found it! */
function Found({ onContinue }: { onContinue: () => void }) {
  const g = birthday.lockedGift.gift;
  useEffect(() => {
    getMusic().setMood("celebration");
    getMusic().playBirthdayTune();
  }, []);
  return (
    <motion.div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
      <Fireworks active rate={700} className="opacity-85" />
      <Confetti count={60} seed={61} />
      <Petals count={16} seed={62} />
      <motion.div initial={{ scale: 0, rotate: -30 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 120, damping: 10, delay: 0.3 }} className="relative h-40 w-24">
        {g.imageFront || g.image ? <SafeImage src={g.imageFront || g.image} alt="" className="h-full w-full object-contain" /> : <WatchArt className="h-full w-full" />}
      </motion.div>
      <motion.h2 initial={{ opacity: 0, y: 20, filter: "blur(10px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ delay: 0.9, duration: 1.4 }} className="relative mt-8 font-serif text-[2.6rem] font-semibold leading-tight [text-shadow:0_4px_24px_rgba(20,8,20,0.9)] sm:text-6xl">
        <span className="gold-text">{g.foundTitle}</span>
      </motion.h2>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8, duration: 1.2 }} className="relative mt-3 font-hand text-[2.2rem] leading-tight text-rose [text-shadow:0_2px_14px_rgba(20,8,20,0.95)] sm:text-5xl">
        {g.foundMessage}
      </motion.p>
      <motion.button type="button" onClick={onContinue} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 3.4 }} className="btn-magic relative mt-10">
        <Sparkles size={16} /> Continue the celebration
      </motion.button>
    </motion.div>
  );
}

export default function WatchReveal({ onContinue }: { onContinue: () => void }) {
  const g = birthday.lockedGift.gift;
  const [step, setStep] = useState<Step>("clock");
  const [where, setWhere] = useState(false);
  const toWatch = useCallback(() => setStep("watch"), []);

  return (
    <motion.div className="fixed inset-0 z-[60] overflow-hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }} role="dialog" aria-modal="true" aria-label="Your gift">
      <div className="absolute inset-0 bg-[radial-gradient(110%_80%_at_50%_40%,#5a2f52_0%,#24122a_55%,#0c060e_100%)]" />
      <ParticleField variant="dust" count={50} intensity={1.4} />
      <AnimatePresence mode="wait">
        {step === "clock" && <ClockIntro key="clock" onDone={toWatch} />}
        {step === "watch" && <Showcase key="watch" onNext={() => setStep("clue1")} />}
        {step === "clue1" && <Clue key="c1" n={1} text={g.clues[0]} cta="I’m there! ✨" onNext={() => setStep("clue2")} onReveal={() => setWhere(true)} />}
        {step === "clue2" && (
          <Clue
            key="c2"
            n={2}
            text={g.clues[1]}
            cta="I found it! 🎁"
            onNext={() => {
              getMusic().chime();
              setStep("found");
            }}
            onReveal={() => setWhere(true)}
          />
        )}
        {step === "found" && <Found key="found" onContinue={onContinue} />}
      </AnimatePresence>

      {/* plain answer, if she wants it */}
      <AnimatePresence>
        {where && (
          <motion.div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#0c060e]/80 px-6 text-center backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div initial={{ y: -30, scale: 0.6 }} animate={{ y: [0, -10, 0], scale: 1 }} transition={{ y: { duration: 1.6, repeat: Infinity }, scale: { type: "spring" } }}>
              <MapPin size={56} className="text-rose drop-shadow-[0_0_16px_rgba(232,167,182,0.8)]" fill="currentColor" />
            </motion.div>
            <p className="mt-5 font-serif text-[2rem] font-semibold leading-tight text-ivory">{g.location}</p>
            <p className="mt-2 font-hand text-2xl text-gold-bright">Go, go, go! 🏃‍♀️</p>
            <button
              type="button"
              onClick={() => {
                setWhere(false);
                getMusic().chime();
                setStep("found");
              }}
              className="btn-magic mt-8"
            >
              I found it! 🎁
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
