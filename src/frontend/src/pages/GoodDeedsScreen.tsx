import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { GameState } from "../hooks/useGameState";

interface GoodDeedsScreenProps {
  state: GameState;
  onAddStars: (n: number) => void;
  onAddBadge: (b: string) => void;
  onAddDeed: (id: string) => void;
  onResetDeeds: () => void;
}

const DEEDS = [
  {
    id: "helping-parents",
    emoji: "🏠",
    title: "Helping Parents",
    desc: "Help your parents with chores and be kind to them!",
    color: "from-violet-500/30 to-violet-700/30",
    border: "border-violet-400/40",
  },
  {
    id: "saying-bismillah",
    emoji: "🌟",
    title: "Saying Bismillah",
    desc: "Say Bismillah before starting any good task!",
    color: "from-amber-500/30 to-amber-700/30",
    border: "border-amber-400/40",
  },
  {
    id: "sharing-friends",
    emoji: "🤝",
    title: "Sharing with Friends",
    desc: "Share your things and be generous with friends!",
    color: "from-teal-500/30 to-teal-700/30",
    border: "border-teal-400/40",
  },
  {
    id: "saying-salaam",
    emoji: "👋",
    title: "Saying Salaam",
    desc: "Greet everyone with Assalamu Alaikum!",
    color: "from-green-500/30 to-green-700/30",
    border: "border-green-400/40",
  },
  {
    id: "reading-quran",
    emoji: "📖",
    title: "Reading Quran",
    desc: "Read or listen to the beautiful words of Allah!",
    color: "from-blue-500/30 to-blue-700/30",
    border: "border-blue-400/40",
  },
  {
    id: "making-dua",
    emoji: "🤲",
    title: "Making Du'a",
    desc: "Raise your hands and make du'a to Allah!",
    color: "from-rose-500/30 to-rose-700/30",
    border: "border-rose-400/40",
  },
];

export default function GoodDeedsScreen({
  state,
  onAddStars,
  onAddBadge,
  onAddDeed,
  onResetDeeds,
}: GoodDeedsScreenProps) {
  const [celebrateId, setCelebrateId] = useState<string | null>(null);

  const handleDeed = (deed: (typeof DEEDS)[0]) => {
    if (state.deedsToday.includes(deed.id)) return;
    onAddDeed(deed.id);
    onAddStars(5);
    setCelebrateId(deed.id);
    setTimeout(() => setCelebrateId(null), 800);

    const newDeeds = [...state.deedsToday, deed.id];
    if (
      newDeeds.length === DEEDS.length &&
      !state.badges.includes("⭐ Good Deeds Hero")
    ) {
      onAddBadge("⭐ Good Deeds Hero");
    }
  };

  return (
    <div className="flex flex-col min-h-full px-4 pt-4 pb-4">
      <div className="flex items-center justify-between mb-2">
        <h2 className="font-display font-black text-xl text-white">
          Good Deeds ⭐
        </h2>
        <div className="game-card px-3 py-1.5 flex items-center gap-1">
          <span className="text-sm">✅</span>
          <span
            className="text-sm font-bold"
            style={{ color: "oklch(0.85 0.17 88)" }}
          >
            {state.deedsToday.length}/6 today
          </span>
        </div>
      </div>

      <p className="text-sm mb-4" style={{ color: "oklch(0.72 0.05 280)" }}>
        Tap a card to do a good deed and earn ⭐ stars!
      </p>

      {state.deedsToday.length === DEEDS.length && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="game-card p-4 mb-4 text-center"
          style={{
            borderColor: "oklch(0.85 0.17 88 / 0.6)",
            background: "oklch(0.35 0.10 88 / 0.3)",
          }}
        >
          <p
            className="font-display font-black text-lg"
            style={{ color: "oklch(0.85 0.17 88)" }}
          >
            🏆 MashAllah! All deeds done today!
          </p>
        </motion.div>
      )}

      <div className="grid grid-cols-2 gap-3">
        {DEEDS.map((deed, i) => {
          const done = state.deedsToday.includes(deed.id);
          const isCelebrating = celebrateId === deed.id;

          return (
            <motion.button
              type="button"
              key={deed.id}
              data-ocid={`deeds.card.${i + 1}`}
              onClick={() => handleDeed(deed)}
              whileTap={!done ? { scale: 0.94 } : {}}
              className={`game-card bg-gradient-to-br ${deed.color} border ${deed.border} p-4 text-left flex flex-col gap-1.5 min-h-[110px] transition-all ${
                isCelebrating ? "animate-celebration" : ""
              } ${done ? "opacity-80" : ""}`}
            >
              <div className="flex items-start justify-between">
                <span className="text-3xl">{deed.emoji}</span>
                <AnimatePresence>
                  {done && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="text-xl animate-star-pop"
                    >
                      ⭐
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
              <span className="font-display font-bold text-white text-sm leading-tight">
                {deed.title}
              </span>
              <span
                className="text-xs leading-tight"
                style={{ color: "oklch(0.72 0.05 280)" }}
              >
                {deed.desc}
              </span>
              {done && (
                <span
                  className="text-xs font-bold"
                  style={{ color: "oklch(0.85 0.17 88)" }}
                >
                  +5 ⭐ Earned!
                </span>
              )}
            </motion.button>
          );
        })}
      </div>

      <button
        type="button"
        data-ocid="deeds.reset_button"
        onClick={onResetDeeds}
        className="mt-4 w-full rounded-full py-3 font-bold text-sm border"
        style={{
          borderColor: "oklch(0.85 0.17 88 / 0.4)",
          color: "oklch(0.85 0.17 88)",
          background: "transparent",
        }}
      >
        🌅 New Day — Reset Deeds
      </button>
    </div>
  );
}
