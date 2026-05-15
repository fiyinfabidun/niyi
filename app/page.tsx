"use client";

import { useState, useEffect, useMemo } from "react";
import { FiLock, FiUnlock } from "react-icons/fi";
import {
  FaTrophy,
  FaHeart,
  FaBirthdayCake,
  FaGift,
  FaStar,
  FaCheckCircle,
  FaQuoteLeft,
  FaEnvelopeOpenText,
} from "react-icons/fa";
import { GiPartyPopper } from "react-icons/gi";
import { IoSparkles } from "react-icons/io5";
import { MdOutlineDangerous } from "react-icons/md";

const SECRET = "top boy";

// ── Types ─────────────────────────────────────────────────────────────────────

interface ConfettiPiece {
  id: number;
  left: number;
  color: string;
  delay: number;
  duration: number;
  size: number;
  isRect: boolean;
}

interface Star {
  size: number;
  left: number;
  top: number;
  delay: number;
}

// ── Confetti ──────────────────────────────────────────────────────────────────

const CONFETTI_COLORS = [
  "#ff6b6b", "#ffd93d", "#6bcb77", "#4d96ff",
  "#ff6bce", "#ff9f1c", "#c77dff", "#cbf3f0",
];

function Confetti() {
  const [pieces, setPieces] = useState<ConfettiPiece[]>([]);

  useEffect(() => {
    setPieces(
      Array.from({ length: 90 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        delay: Math.random() * 4,
        duration: 2.5 + Math.random() * 3,
        size: 6 + Math.random() * 10,
        isRect: Math.random() > 0.5,
      }))
    );
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
      {pieces.map((p) => (
        <div
          key={p.id}
          className="confetti-fall absolute"
          style={{
            left: `${p.left}%`,
            top: "-20px",
            width: p.isRect ? p.size * 0.6 : p.size,
            height: p.isRect ? p.size * 1.4 : p.size,
            borderRadius: p.isRect ? "2px" : "50%",
            backgroundColor: p.color,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}
    </div>
  );
}

// ── Floating Hearts ───────────────────────────────────────────────────────────

function FloatingHearts() {
  const hearts = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        id: i,
        left: `${4 + i * 7}%`,
        delay: `${i * 0.5}s`,
        duration: `${5 + (i % 4)}s`,
        size: 14 + (i % 3) * 6,
        color: i % 2 === 0 ? "#f43f5e" : "#ec4899",
      })),
    []
  );

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {hearts.map((h) => (
        <span
          key={h.id}
          className="float-up absolute select-none"
          style={{
            left: h.left,
            bottom: "-60px",
            animationDelay: h.delay,
            animationDuration: h.duration,
            color: h.color,
            fontSize: h.size,
          }}
        >
          <FaHeart />
        </span>
      ))}
    </div>
  );
}

// ── Lock Screen ───────────────────────────────────────────────────────────────

function LockScreen({ onUnlock }: { onUnlock: () => void }) {
  const [input, setInput] = useState("");
  const [shake, setShake] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [stars, setStars] = useState<Star[]>([]);

  useEffect(() => {
    setStars(
      Array.from({ length: 35 }, () => ({
        size: Math.random() * 3 + 1,
        left: Math.random() * 100,
        top: Math.random() * 100,
        delay: Math.random() * 3,
      }))
    );
  }, []);

  const handleSubmit = () => {
    if (input.toLowerCase().trim() === SECRET) {
      onUnlock();
    } else {
      setShake(true);
      setAttempts((a) => a + 1);
      setTimeout(() => setShake(false), 600);
      setInput("");
    }
  };

  const errorMsg =
    attempts === 0 ? null
    : attempts === 1 ? "nope!! try again"
    : attempts === 2 ? "hmm... still wrong"
    : attempts === 3 ? "think about what i call you"
    : "babe. BABE. you know this one";

  return (
    <div className="min-h-screen bg-linear-to-br from-[#1a0533] via-[#2d0a4e] to-[#0d0221] flex items-center justify-center p-4 relative overflow-hidden">
      {stars.map((s, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-white twinkle"
          style={{
            width: s.size,
            height: s.size,
            left: `${s.left}%`,
            top: `${s.top}%`,
            animationDelay: `${s.delay}s`,
            animationDuration: `${2 + s.delay}s`,
          }}
        />
      ))}

      <div
        className={`bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 sm:p-12 max-w-md w-full text-center shadow-2xl ${
          shake ? "animate-shake" : ""
        }`}
      >
        <div className="flex justify-center mb-5 animate-bounce-slow">
          <FiLock size={56} className="text-pink-400" />
        </div>

        <h1 className="text-white text-2xl sm:text-3xl font-bold mb-2 tracking-tight">
          psst... this page is secret
        </h1>
        <p className="text-white/50 text-sm mb-8">
          you&apos;ll need the secret key to get in
        </p>

        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          placeholder="enter the secret key..."
          autoComplete="off"
          className="w-full bg-white/10 border border-white/25 rounded-xl px-4 py-3 text-white placeholder-white/35 text-center text-lg focus:outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-400/30 mb-4 transition-all"
        />

        <button
          onClick={handleSubmit}
          className="w-full bg-linear-to-r from-pink-500 to-purple-600 hover:from-pink-400 hover:to-purple-500 text-white font-bold py-3 rounded-xl transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-pink-500/25 text-lg flex items-center justify-center gap-2"
        >
          <FiUnlock size={18} />
          unlock
        </button>

        {errorMsg && (
          <p className="text-rose-400 text-sm mt-5 animate-fadeIn font-medium">
            {errorMsg}
          </p>
        )}
      </div>
    </div>
  );
}

// ── Omni-Man Card ─────────────────────────────────────────────────────────────

function OmniManCard() {
  const [revealed, setRevealed] = useState(false);

  if (!revealed) {
    return (
      <div className="rounded-2xl border-2 border-dashed border-red-800/50 bg-zinc-950/80 p-8 text-center mb-5 animate-popIn" style={{ animationDelay: "0.55s" }}>
        <MdOutlineDangerous size={36} className="text-red-600 mx-auto mb-3" />
        <p className="text-red-500 font-black text-xs uppercase tracking-widest mb-1">
          ⚠ classified transmission ⚠
        </p>
        <p className="text-zinc-500 text-sm mb-5">
          incoming message from Nolan Grayson.<br />
          you probably don&apos;t want to open this.
        </p>
        <button
          onClick={() => setRevealed(true)}
          className="bg-red-700 hover:bg-red-600 active:scale-95 text-white font-black py-3 px-8 rounded-xl transition-all hover:scale-105 shadow-lg shadow-red-900/50"
        >
          open anyway
        </button>
      </div>
    );
  }

  return (
    <div className="bg-linear-to-br from-red-950 to-zinc-900 border border-red-800/60 rounded-2xl p-6 text-left shadow-xl mb-5 animate-popIn" style={{ animationDelay: "0s" }}>
      {/* live indicator */}
      <div className="flex items-center gap-2 bg-red-900/30 border border-red-800/40 rounded-lg px-3 py-2 mb-5">
        <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse shrink-0" />
        <p className="text-red-400 font-black text-xs uppercase tracking-widest">
          live transmission · omni-man
        </p>
      </div>

      {/* setup */}
      <p className="text-zinc-400 text-sm italic mb-4">
        your boyfriend, when asked if he&apos;d ever leave you for someone else:
      </p>

      <FaQuoteLeft size={18} className="text-red-700 mb-2" />
      <blockquote className="text-white text-base sm:text-lg font-semibold leading-relaxed pl-4 border-l-4 border-red-600 mb-2">
        Sure. I was happy. For a time. But I&apos;m loyal to Viltrum, not this
        pathetic excuse for a civilization.
      </blockquote>
      <p className="text-zinc-600 text-xs pl-4 mb-5 italic">
        *immediately punches through 3 skyscrapers and flies off*
      </p>

      {/* translation */}
      <div className="bg-white/5 border border-white/10 rounded-xl p-4 mb-5">
        <p className="text-zinc-500 text-xs font-black uppercase tracking-widest mb-1">
          translation for normal people:
        </p>
        <p className="text-green-400 text-sm font-semibold">
          &quot;i&apos;d stay loyal to you obviously. you&apos;re basically my Viltrum.&quot; 💚
        </p>
      </div>

    </div>
  );
}

// ── Birthday Reveal ───────────────────────────────────────────────────────────

const BIRTHDAY_FACTS = [
  "still the most handsome person i know (scientifically confirmed)",
  "objectively funnier than everyone else on earth",
  "annoyingly good at like... everything???",
  "somehow gets more amazing every single year",
  "i would choose you every single time. no hesitation.",
];

function BirthdayReveal() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="min-h-screen bg-linear-to-br from-pink-100 via-rose-50 to-purple-100 relative overflow-hidden">
      <Confetti />
      <FloatingHearts />

      <div
        className={`relative z-10 max-w-2xl mx-auto px-4 py-12 sm:py-16 text-center transition-opacity duration-700 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      >
        {/* badge */}
        <div className="flex items-center justify-center gap-2 text-pink-500 font-bold tracking-widest text-xs uppercase mb-6 animate-fadeIn">
          <GiPartyPopper size={16} />
          access granted
          <GiPartyPopper size={16} />
        </div>

        {/* heading */}
        <div className="mb-8 animate-popIn" style={{ animationDelay: "0.1s" }}>
          <h1 className="gradient-text text-6xl sm:text-8xl font-black leading-none tracking-tight mb-5">
            HAPPY<br />BIRTHDAY ADENIYI!!!
          </h1>
          <div className="flex items-center justify-center gap-3 text-4xl text-rose-400">
            <FaBirthdayCake />
            <FaGift className="text-purple-400" />
            <IoSparkles className="text-amber-400" />
          </div>
        </div>

        {/* love message */}
        <div
          className="bg-white/80 backdrop-blur rounded-3xl p-6 sm:p-8 shadow-xl mb-5 border border-pink-200 animate-popIn"
          style={{ animationDelay: "0.25s" }}
        >
          <div className="flex justify-center mb-4">
            <FaHeart size={36} className="text-rose-400 pulse-heart" />
          </div>
          <p className="text-2xl sm:text-3xl font-black text-rose-500 mb-3">
            i love you so so so so much
          </p>
          <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
            like an embarrassing amount. like an{" "}
            <span className="font-semibold text-pink-500">
              &quot;i think about you literally all the time&quot;
            </span>{" "}
            amount. you are my absolute favorite person on this entire planet
            and i mean that with my whole entire chest.
          </p>
        </div>

        {/* top boy award */}
        <div
          className="bg-linear-to-r from-amber-400 to-yellow-300 rounded-2xl p-6 text-left shadow-lg mb-5 animate-popIn"
          style={{ animationDelay: "0.4s" }}
        >
          <div className="flex items-center gap-4 mb-3">
            <FaTrophy size={44} className="text-amber-800 shrink-0" />
            <div>
              <p className="font-black text-amber-900 text-lg uppercase tracking-widest">
                Official Award
              </p>
              <p className="text-amber-800 text-sm">certified and legally binding</p>
            </div>
          </div>
          <p className="text-amber-900 text-3xl font-black">TOP BOY OF THE YEAR</p>
          <p className="text-amber-800 mt-2 text-sm">
            awarded annually. no competition. the rest were disqualified for simply
            not being you.
          </p>
        </div>

        {/* omni-man card */}
        <OmniManCard />

        {/* birthday facts */}
        <div
          className="bg-white/80 backdrop-blur rounded-2xl p-6 shadow-lg border border-purple-200 mb-5 text-left animate-popIn"
          style={{ animationDelay: "0.7s" }}
        >
          <p className="text-purple-700 font-black text-lg mb-5 text-center">
            official birthday facts about you
          </p>
          <ul className="space-y-3">
            {BIRTHDAY_FACTS.map((fact, i) => (
              <li key={i} className="flex items-start gap-3 text-gray-700 text-sm sm:text-base">
                <FaCheckCircle size={18} className="text-purple-400 mt-0.5 shrink-0" />
                {fact}
              </li>
            ))}
          </ul>
        </div>

        {/* final message */}
        <div
          className="bg-linear-to-br from-rose-400 to-pink-600 rounded-3xl p-8 sm:p-10 text-white shadow-2xl animate-popIn"
          style={{ animationDelay: "0.85s" }}
        >
          <FaEnvelopeOpenText size={52} className="mx-auto mb-5 opacity-90" />
          <p className="text-3xl font-black mb-4">here&apos;s to YOU</p>
          <p className="text-white/90 text-base sm:text-lg leading-relaxed">
            on your birthday and every single day that comes after — i&apos;m so
            grateful it&apos;s you. always, always you.{" "}
            <span className="font-bold">happy birthday, my top boy.</span>
          </p>
          <div className="flex items-center justify-center gap-4 mt-6 text-3xl">
            <GiPartyPopper className="text-yellow-200" />
            <FaHeart className="text-white pulse-heart" />
            <FaBirthdayCake className="text-yellow-200" />
            <FaHeart className="text-white pulse-heart" />
            <GiPartyPopper className="text-yellow-200" />
          </div>
        </div>

        <p className="text-gray-400 text-xs mt-10">made with way too much love</p>
      </div>
    </div>
  );
}

// ── Root ──────────────────────────────────────────────────────────────────────

export default function Home() {
  const [unlocked, setUnlocked] = useState(false);
  return unlocked ? (
    <BirthdayReveal />
  ) : (
    <LockScreen onUnlock={() => setUnlocked(true)} />
  );
}
