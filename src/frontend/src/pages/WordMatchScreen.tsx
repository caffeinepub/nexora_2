import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import type { GameState } from "../hooks/useGameState";

interface WordMatchScreenProps {
  state: GameState;
  onAddStars: (n: number) => void;
  onAddBadge: (b: string) => void;
  onCompleteWordMatch: () => void;
}

const PAIRS = [
  {
    id: "mosque",
    word: "Mosque",
    image: "/assets/generated/icon-mosque-transparent.dim_150x150.png",
  },
  {
    id: "quran",
    word: "Quran",
    image: "/assets/generated/icon-quran-transparent.dim_150x150.png",
  },
  {
    id: "kaaba",
    word: "Kaaba",
    image: "/assets/generated/icon-kaaba-transparent.dim_150x150.png",
  },
  {
    id: "prayermat",
    word: "Prayer Mat",
    image: "/assets/generated/icon-prayermat-transparent.dim_150x150.png",
  },
];

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

export default function WordMatchScreen({
  state,
  onAddStars,
  onAddBadge,
  onCompleteWordMatch,
}: WordMatchScreenProps) {
  const [words, setWords] = useState(() => shuffle(PAIRS));
  const [images, setImages] = useState(() => shuffle(PAIRS));
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [wrongPair, setWrongPair] = useState<{
    word: string;
    image: string;
  } | null>(null);
  const [completed, setCompleted] = useState(false);
  const [newMatchAnim, setNewMatchAnim] = useState<string | null>(null);

  const handleReset = useCallback(() => {
    setWords(shuffle(PAIRS));
    setImages(shuffle(PAIRS));
    setSelectedWord(null);
    setSelectedImage(null);
    setMatched([]);
    setWrongPair(null);
    setCompleted(false);
  }, []);

  useEffect(() => {
    if (selectedWord && selectedImage) {
      if (selectedWord === selectedImage) {
        const newMatched = [...matched, selectedWord];
        setMatched(newMatched);
        setNewMatchAnim(selectedWord);
        onAddStars(15);
        setTimeout(() => setNewMatchAnim(null), 800);
        setSelectedWord(null);
        setSelectedImage(null);
        if (newMatched.length === PAIRS.length) {
          setTimeout(() => {
            setCompleted(true);
            onCompleteWordMatch();
            if (!state.wordMatchCompleted) {
              onAddBadge("🔤 Word Master");
            }
          }, 500);
        }
      } else {
        setWrongPair({ word: selectedWord, image: selectedImage });
        setTimeout(() => {
          setWrongPair(null);
          setSelectedWord(null);
          setSelectedImage(null);
        }, 700);
      }
    }
  }, [
    selectedWord,
    selectedImage,
    matched,
    onAddStars,
    onAddBadge,
    onCompleteWordMatch,
    state.wordMatchCompleted,
  ]);

  if (completed) {
    return (
      <div className="flex flex-col items-center justify-center min-h-full px-4 py-8">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="game-card p-8 text-center max-w-sm w-full"
        >
          <div className="text-6xl mb-3">🎊</div>
          <h2 className="font-display text-3xl font-black text-white mb-2">
            Great Job!
          </h2>
          <p className="mb-3" style={{ color: "oklch(0.75 0.05 280)" }}>
            You matched all 4 pairs!
          </p>
          <div className="flex items-center justify-center gap-2 mb-6">
            <span className="text-2xl">⭐</span>
            <span
              className="font-display font-black text-xl"
              style={{ color: "oklch(0.85 0.17 88)" }}
            >
              +60 stars earned!
            </span>
          </div>
          <button
            type="button"
            data-ocid="wordmatch.reset_button"
            onClick={handleReset}
            className="btn-gold w-full"
          >
            🔄 Play Again!
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-full px-4 pt-4 pb-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display font-black text-xl text-white">
          Word Match 🔤
        </h2>
        <div className="game-card px-3 py-1.5 flex items-center gap-1">
          <span className="text-sm">✅</span>
          <span
            className="text-sm font-bold"
            style={{ color: "oklch(0.85 0.17 88)" }}
          >
            {matched.length}/4
          </span>
        </div>
      </div>

      <p className="text-sm mb-4" style={{ color: "oklch(0.72 0.05 280)" }}>
        Tap a word, then tap its matching picture!
      </p>

      <div className="flex gap-3 flex-1">
        {/* Words column */}
        <div className="flex flex-col gap-3 flex-1">
          <p
            className="text-xs font-bold text-center"
            style={{ color: "oklch(0.70 0.14 195)" }}
          >
            WORDS
          </p>
          {words.map((pair, i) => {
            const isMatched = matched.includes(pair.id);
            const isSelected = selectedWord === pair.id;
            const isWrong = wrongPair?.word === pair.id;

            return (
              <motion.button
                type="button"
                key={`word-${pair.id}`}
                data-ocid={`wordmatch.word_item.${i + 1}`}
                onClick={() => {
                  if (isMatched || selectedWord === pair.id) return;
                  setSelectedWord(pair.id);
                }}
                disabled={isMatched}
                whileTap={!isMatched ? { scale: 0.95 } : {}}
                className={`rounded-2xl p-4 font-display font-bold text-base border-2 transition-all text-center ${isWrong ? "animate-shake" : ""}`}
                style={{
                  background: isMatched
                    ? "oklch(0.42 0.14 145 / 0.8)"
                    : isSelected
                      ? "oklch(0.55 0.20 195 / 0.8)"
                      : isWrong
                        ? "oklch(0.38 0.14 25 / 0.8)"
                        : "oklch(0.22 0.06 280 / 0.9)",
                  borderColor: isMatched
                    ? "oklch(0.68 0.17 145)"
                    : isSelected
                      ? "oklch(0.70 0.14 195)"
                      : isWrong
                        ? "oklch(0.62 0.22 25)"
                        : "oklch(0.85 0.17 88 / 0.3)",
                  color: "white",
                }}
              >
                {isMatched ? "✅ " : ""}
                {pair.word}
              </motion.button>
            );
          })}
        </div>

        {/* Images column */}
        <div className="flex flex-col gap-3 flex-1">
          <p
            className="text-xs font-bold text-center"
            style={{ color: "oklch(0.85 0.17 88)" }}
          >
            PICTURES
          </p>
          {images.map((pair, i) => {
            const isMatched = matched.includes(pair.id);
            const isSelected = selectedImage === pair.id;
            const isWrong = wrongPair?.image === pair.id;

            return (
              <motion.button
                type="button"
                key={`img-${pair.id}`}
                data-ocid={`wordmatch.image_item.${i + 1}`}
                onClick={() => {
                  if (isMatched || selectedImage === pair.id) return;
                  setSelectedImage(pair.id);
                }}
                disabled={isMatched}
                whileTap={!isMatched ? { scale: 0.95 } : {}}
                className={`rounded-2xl p-3 border-2 transition-all flex items-center justify-center ${
                  isWrong ? "animate-shake" : ""
                } ${newMatchAnim === pair.id ? "animate-bounce-in" : ""}`}
                style={{
                  minHeight: "72px",
                  background: isMatched
                    ? "oklch(0.42 0.14 145 / 0.8)"
                    : isSelected
                      ? "oklch(0.55 0.20 195 / 0.8)"
                      : isWrong
                        ? "oklch(0.38 0.14 25 / 0.8)"
                        : "oklch(0.22 0.06 280 / 0.9)",
                  borderColor: isMatched
                    ? "oklch(0.68 0.17 145)"
                    : isSelected
                      ? "oklch(0.70 0.14 195)"
                      : isWrong
                        ? "oklch(0.62 0.22 25)"
                        : "oklch(0.85 0.17 88 / 0.3)",
                }}
              >
                <img
                  src={pair.image}
                  alt={pair.word}
                  className="w-12 h-12 object-contain"
                />
              </motion.button>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        data-ocid="wordmatch.reset_button"
        onClick={handleReset}
        className="mt-4 w-full rounded-full py-3 font-bold text-sm border"
        style={{
          borderColor: "oklch(0.85 0.17 88 / 0.4)",
          color: "oklch(0.85 0.17 88)",
          background: "transparent",
        }}
      >
        🔄 Reset Game
      </button>
    </div>
  );
}
