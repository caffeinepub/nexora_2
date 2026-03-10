import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { GameState } from "../hooks/useGameState";

interface DuasScreenProps {
  state: GameState;
  onAddStars: (n: number) => void;
  onAddBadge: (b: string) => void;
  onLearnDua: (id: string) => void;
}

const DUAS = [
  {
    id: "before-eating",
    title: "Before Eating",
    emoji: "🍽️",
    arabic: "بِسْمِ اللَّهِ",
    transliteration: "Bismillah",
    english: "In the name of Allah",
    color: "from-amber-500/20 to-amber-700/20",
    border: "border-amber-400/30",
  },
  {
    id: "after-eating",
    title: "After Eating",
    emoji: "😊",
    arabic: "الْحَمْدُ لِلَّهِ",
    transliteration: "Alhamdulillah",
    english: "All praise be to Allah",
    color: "from-green-500/20 to-green-700/20",
    border: "border-green-400/30",
  },
  {
    id: "before-sleeping",
    title: "Before Sleeping",
    emoji: "🌙",
    arabic: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
    transliteration: "Bismika Allahumma amutu wa ahya",
    english: "In Your name, O Allah, I die and I live",
    color: "from-indigo-500/20 to-indigo-700/20",
    border: "border-indigo-400/30",
  },
  {
    id: "waking-up",
    title: "Waking Up",
    emoji: "☀️",
    arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا",
    transliteration: "Alhamdulillahil-ladhi ahyana",
    english: "All praise to Allah who gave us life after death",
    color: "from-yellow-500/20 to-yellow-700/20",
    border: "border-yellow-400/30",
  },
  {
    id: "entering-home",
    title: "Entering Home",
    emoji: "🏠",
    arabic: "بِسْمِ اللَّهِ وَلَجْنَا",
    transliteration: "Bismillahi walajna",
    english: "In the name of Allah we enter",
    color: "from-teal-500/20 to-teal-700/20",
    border: "border-teal-400/30",
  },
  {
    id: "leaving-home",
    title: "Leaving Home",
    emoji: "🚪",
    arabic: "بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ",
    transliteration: "Bismillahi tawakkaltu alallah",
    english: "In the name of Allah, I trust in Allah",
    color: "from-purple-500/20 to-purple-700/20",
    border: "border-purple-400/30",
  },
];

export default function DuasScreen({
  state,
  onAddStars,
  onAddBadge,
  onLearnDua,
}: DuasScreenProps) {
  const [expanded, setExpanded] = useState<string | null>(null);

  const handleLearn = (dua: (typeof DUAS)[0]) => {
    if (state.duasLearned.includes(dua.id)) return;
    onLearnDua(dua.id);
    onAddStars(5);

    const newLearned = [...state.duasLearned, dua.id];
    if (
      newLearned.length === DUAS.length &&
      !state.badges.includes("🤲 Dua Learner")
    ) {
      onAddBadge("🤲 Dua Learner");
    }
  };

  return (
    <div className="flex flex-col min-h-full px-4 pt-4 pb-4">
      <div className="flex items-center justify-between mb-2">
        <h2 className="font-display font-black text-xl text-white">
          Daily Duas 🤲
        </h2>
        <div className="game-card px-3 py-1.5 flex items-center gap-1">
          <span className="text-sm">📖</span>
          <span
            className="text-sm font-bold"
            style={{ color: "oklch(0.85 0.17 88)" }}
          >
            {state.duasLearned.length}/6 learned
          </span>
        </div>
      </div>

      <p className="text-sm mb-4" style={{ color: "oklch(0.72 0.05 280)" }}>
        Tap a card to expand and learn the dua!
      </p>

      <div className="flex flex-col gap-3">
        {DUAS.map((dua, i) => {
          const isExpanded = expanded === dua.id;
          const isLearned = state.duasLearned.includes(dua.id);

          return (
            <motion.div
              key={dua.id}
              data-ocid={`duas.card.${i + 1}`}
              layout
              className={`game-card bg-gradient-to-br ${dua.color} border ${dua.border} overflow-hidden`}
            >
              <button
                type="button"
                onClick={() => setExpanded(isExpanded ? null : dua.id)}
                className="w-full p-4 text-left flex items-center gap-3"
              >
                <span className="text-2xl flex-shrink-0">{dua.emoji}</span>
                <div className="flex-1">
                  <p className="font-display font-bold text-white">
                    {dua.title}
                  </p>
                  {!isExpanded && (
                    <p
                      className="text-xs mt-0.5"
                      style={{ color: "oklch(0.72 0.05 280)" }}
                    >
                      {dua.transliteration}
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  {isLearned && <span className="text-lg">⭐</span>}
                  <span className="text-white/60">
                    {isExpanded ? "▲" : "▼"}
                  </span>
                </div>
              </button>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-4 flex flex-col gap-3">
                      <div
                        className="rounded-xl p-4 text-center"
                        style={{ background: "oklch(0.18 0.06 285 / 0.8)" }}
                      >
                        <p
                          className="arabic-text text-3xl font-bold leading-loose"
                          style={{ color: "oklch(0.85 0.17 88)" }}
                        >
                          {dua.arabic}
                        </p>
                      </div>

                      <div className="text-center">
                        <p
                          className="text-xs font-bold mb-1"
                          style={{ color: "oklch(0.70 0.14 195)" }}
                        >
                          TRANSLITERATION
                        </p>
                        <p className="text-base font-bold italic text-white">
                          {dua.transliteration}
                        </p>
                      </div>

                      <div className="text-center">
                        <p
                          className="text-xs font-bold mb-1"
                          style={{ color: "oklch(0.70 0.14 195)" }}
                        >
                          MEANING
                        </p>
                        <p className="text-sm text-white/90">{dua.english}</p>
                      </div>

                      <button
                        type="button"
                        data-ocid={`duas.learned_button.${i + 1}`}
                        onClick={() => handleLearn(dua)}
                        disabled={isLearned}
                        className={`w-full rounded-full py-3 font-bold text-sm transition-all ${
                          isLearned ? "opacity-60 cursor-default" : "btn-gold"
                        }`}
                        style={
                          isLearned
                            ? {
                                background: "oklch(0.35 0.10 88 / 0.5)",
                                color: "oklch(0.85 0.17 88)",
                              }
                            : {}
                        }
                      >
                        {isLearned ? "✅ Learned! +5 ⭐" : "I learned this! ⭐"}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
