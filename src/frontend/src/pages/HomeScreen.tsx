import { motion } from "motion/react";
import { type GameState, getLevelName } from "../hooks/useGameState";

interface HomeScreenProps {
  state: GameState;
  onNavigate: (screen: string) => void;
}

const modes = [
  {
    id: "quiz",
    icon: "🧠",
    label: "Quiz Mode",
    desc: "Answer fun questions!",
    color: "from-purple-500/30 to-purple-700/30",
    border: "border-purple-400/40",
  },
  {
    id: "wordmatch",
    icon: "🔤",
    label: "Word Match",
    desc: "Match words to pictures!",
    color: "from-teal-500/30 to-teal-700/30",
    border: "border-teal-400/40",
  },
  {
    id: "deeds",
    icon: "⭐",
    label: "Good Deeds",
    desc: "Collect good deed stars!",
    color: "from-green-500/30 to-green-700/30",
    border: "border-green-400/40",
  },
  {
    id: "duas",
    icon: "🤲",
    label: "Daily Duas",
    desc: "Learn beautiful duas!",
    color: "from-amber-500/30 to-amber-700/30",
    border: "border-amber-400/40",
  },
];

const DECO_STARS = [
  { top: 10, left: 5, delay: 0.0, size: 10 },
  { top: 21, left: 78, delay: 0.4, size: 14 },
  { top: 35, left: 18, delay: 0.8, size: 10 },
  { top: 48, left: 88, delay: 1.2, size: 18 },
  { top: 62, left: 42, delay: 1.6, size: 10 },
  { top: 76, left: 8, delay: 2.0, size: 14 },
  { top: 88, left: 65, delay: 2.4, size: 18 },
  { top: 14, left: 55, delay: 2.8, size: 10 },
];

export default function HomeScreen({ state, onNavigate }: HomeScreenProps) {
  return (
    <div className="relative flex flex-col items-center px-4 pt-4 pb-4 min-h-full">
      {/* Twinkling stars decoration */}
      {DECO_STARS.map((star) => (
        <div
          key={`deco-${star.top}-${star.left}`}
          className="absolute text-yellow-300 animate-twinkle pointer-events-none select-none"
          style={{
            top: `${star.top}%`,
            left: `${star.left}%`,
            animationDelay: `${star.delay}s`,
            fontSize: `${star.size}px`,
            opacity: 0.6,
          }}
        >
          ✦
        </div>
      ))}

      {/* Background image */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "url('/assets/generated/bg-main.dim_800x1400.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center top",
          opacity: 0.25,
        }}
      />

      {/* Character */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 mt-2"
      >
        <motion.img
          src="/assets/generated/character-boy-transparent.dim_200x300.png"
          alt="Muslim Explorer Character"
          className="w-32 h-auto drop-shadow-2xl"
          animate={{ y: [0, -8, 0] }}
          transition={{
            duration: 3,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
      </motion.div>

      {/* Greeting */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="relative z-10 text-center mb-2"
      >
        <p
          className="text-xl font-bold"
          style={{ color: "oklch(0.85 0.17 88)" }}
        >
          ☪️ Assalamu Alaikum! ☪️
        </p>
        <h1
          className="font-display text-2xl font-black text-white mt-1"
          style={{ textShadow: "0 2px 12px oklch(0.85 0.17 88 / 0.5)" }}
        >
          Little Muslim Explorer
        </h1>
        <p className="text-sm mt-1" style={{ color: "oklch(0.75 0.08 280)" }}>
          Learn Islam the fun way! 🌟
        </p>
      </motion.div>

      {/* Stats row */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="relative z-10 flex gap-3 mb-4"
      >
        <div className="game-card px-4 py-2 flex items-center gap-2">
          <span className="text-xl">⭐</span>
          <span
            className="font-display font-black text-lg"
            style={{ color: "oklch(0.85 0.17 88)" }}
          >
            {state.stars}
          </span>
        </div>
        <div className="game-card px-4 py-2 flex items-center gap-2">
          <span
            className="text-sm font-bold"
            style={{ color: "oklch(0.85 0.17 88)" }}
          >
            Lv.{state.level}
          </span>
          <span className="text-sm text-white/80">
            {getLevelName(state.level)}
          </span>
        </div>
        {state.badges.length > 0 && (
          <div className="game-card px-4 py-2 flex items-center gap-1">
            <span className="text-xl">🏅</span>
            <span className="text-sm font-bold text-white">
              {state.badges.length}
            </span>
          </div>
        )}
      </motion.div>

      {/* Mode cards */}
      <div className="relative z-10 grid grid-cols-2 gap-3 w-full max-w-sm">
        {modes.map((mode, i) => (
          <motion.button
            type="button"
            key={mode.id}
            onClick={() => onNavigate(mode.id)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + i * 0.1 }}
            whileTap={{ scale: 0.94 }}
            whileHover={{ scale: 1.03 }}
            className={`game-card bg-gradient-to-br ${mode.color} border ${mode.border} p-4 text-left flex flex-col gap-1 min-h-[100px] cursor-pointer`}
          >
            <span className="text-3xl">{mode.icon}</span>
            <span className="font-display font-bold text-white text-sm leading-tight">
              {mode.label}
            </span>
            <span className="text-xs" style={{ color: "oklch(0.75 0.05 280)" }}>
              {mode.desc}
            </span>
          </motion.button>
        ))}
      </div>

      {/* Badges section */}
      {state.badges.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="relative z-10 mt-4 w-full max-w-sm"
        >
          <p
            className="text-xs font-bold mb-2"
            style={{ color: "oklch(0.85 0.17 88)" }}
          >
            🏅 MY BADGES
          </p>
          <div className="flex flex-wrap gap-2">
            {state.badges.map((badge) => (
              <span
                key={badge}
                className="game-card px-3 py-1 text-xs font-bold text-white"
              >
                {badge}
              </span>
            ))}
          </div>
        </motion.div>
      )}

      {/* Footer */}
      <div className="relative z-10 mt-6 text-center">
        <p className="text-xs" style={{ color: "oklch(0.45 0.03 280)" }}>
          © {new Date().getFullYear()}.{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noreferrer"
            style={{ color: "oklch(0.55 0.05 280)" }}
          >
            Built with ❤️ using caffeine.ai
          </a>
        </p>
      </div>
    </div>
  );
}
