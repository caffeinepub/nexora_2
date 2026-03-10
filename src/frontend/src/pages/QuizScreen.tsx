import { AnimatePresence, motion } from "motion/react";
import { useCallback, useState } from "react";
import type { GameState } from "../hooks/useGameState";

interface QuizScreenProps {
  state: GameState;
  onAddStars: (n: number) => void;
  onAddBadge: (b: string) => void;
  onCompleteQuiz: () => void;
}

const questions = [
  {
    id: "q1",
    q: "How many pillars of Islam are there?",
    options: ["3", "5", "7", "10"],
    answer: 1,
  },
  {
    id: "q2",
    q: "What do we say before eating?",
    options: ["Alhamdulillah", "Bismillah", "SubhanAllah", "Allahu Akbar"],
    answer: 1,
  },
  {
    id: "q3",
    q: "Who is the last Prophet of Islam?",
    options: [
      "Prophet Isa",
      "Prophet Musa",
      "Prophet Muhammad ﷺ",
      "Prophet Ibrahim",
    ],
    answer: 2,
  },
  {
    id: "q4",
    q: "How many times do Muslims pray each day?",
    options: ["3", "4", "5", "6"],
    answer: 2,
  },
  {
    id: "q5",
    q: "What is the holy book of Islam?",
    options: ["Torah", "Bible", "Quran", "Zabur"],
    answer: 2,
  },
  {
    id: "q6",
    q: "Which city has the Kaaba?",
    options: ["Madinah", "Jerusalem", "Cairo", "Makkah"],
    answer: 3,
  },
  {
    id: "q7",
    q: "What do we say after sneezing?",
    options: ["Bismillah", "Alhamdulillah", "Inshallah", "MashAllah"],
    answer: 1,
  },
  {
    id: "q8",
    q: "How many days do Muslims fast in Ramadan?",
    options: ["28 days", "29 or 30 days", "31 days", "25 days"],
    answer: 1,
  },
  {
    id: "q9",
    q: "What direction do Muslims face when praying?",
    options: ["North", "East", "Qibla (towards Makkah)", "West"],
    answer: 2,
  },
  {
    id: "q10",
    q: "What is the first pillar of Islam?",
    options: ["Salah", "Zakat", "Shahadah", "Sawm"],
    answer: 2,
  },
];

const OPTION_LETTERS = ["A", "B", "C", "D"];
const OPTION_OCIDS = [
  "quiz.answer_button.1",
  "quiz.answer_button.2",
  "quiz.answer_button.3",
  "quiz.answer_button.4",
];

export default function QuizScreen({
  state,
  onAddStars,
  onAddBadge,
  onCompleteQuiz,
}: QuizScreenProps) {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [shakeIdx, setShakeIdx] = useState<number | null>(null);

  const handleAnswer = useCallback(
    (idx: number) => {
      if (selected !== null) return;
      setSelected(idx);
      const correct = questions[current].answer === idx;
      if (correct) {
        setScore((s) => s + 1);
        onAddStars(10);
      } else {
        setShakeIdx(idx);
        setTimeout(() => setShakeIdx(null), 600);
      }
    },
    [selected, current, onAddStars],
  );

  const handleNext = useCallback(() => {
    if (current + 1 >= questions.length) {
      setFinished(true);
      onCompleteQuiz();
      const bonus = score >= 8 ? 50 : score >= 5 ? 20 : 5;
      onAddStars(bonus);
      if (!state.quizCompleted) {
        onAddBadge("🧠 First Quiz");
      }
    } else {
      setCurrent((c) => c + 1);
      setSelected(null);
    }
  }, [
    current,
    score,
    onCompleteQuiz,
    onAddStars,
    onAddBadge,
    state.quizCompleted,
  ]);

  const handleRestart = useCallback(() => {
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  }, []);

  const q = questions[current];
  const progress =
    ((current + (selected !== null ? 1 : 0)) / questions.length) * 100;

  if (finished) {
    return (
      <div className="flex flex-col items-center justify-center min-h-full px-4 py-8">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="game-card p-8 text-center max-w-sm w-full"
        >
          <div className="text-6xl mb-4">
            {score >= 8 ? "🏆" : score >= 5 ? "🌟" : "👍"}
          </div>
          <h2 className="font-display text-3xl font-black text-white mb-2">
            Quiz Complete!
          </h2>
          <p className="text-lg mb-4" style={{ color: "oklch(0.75 0.05 280)" }}>
            You got
          </p>
          <div
            className="text-5xl font-display font-black mb-1"
            style={{ color: "oklch(0.85 0.17 88)" }}
          >
            {score}/{questions.length}
          </div>
          <p className="mb-4" style={{ color: "oklch(0.75 0.05 280)" }}>
            correct answers!
          </p>
          {score >= 8 && (
            <p className="text-green-400 font-bold mb-4">
              🎉 MashAllah! Amazing!
            </p>
          )}
          {score >= 5 && score < 8 && (
            <p className="text-teal-400 font-bold mb-4">
              Well done! Keep learning! 📚
            </p>
          )}
          {score < 5 && (
            <p className="text-amber-400 font-bold mb-4">
              Keep practicing! You can do it! 💪
            </p>
          )}
          <div className="flex items-center justify-center gap-2 mb-6">
            <span className="text-2xl">⭐</span>
            <span
              className="font-display font-black text-xl"
              style={{ color: "oklch(0.85 0.17 88)" }}
            >
              +{score * 10} stars earned!
            </span>
          </div>
          <button
            type="button"
            data-ocid="quiz.restart_button"
            onClick={handleRestart}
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
        <div className="game-card px-3 py-1.5">
          <span className="text-sm font-bold text-white">
            Question {current + 1} / {questions.length}
          </span>
        </div>
        <div className="game-card px-3 py-1.5 flex items-center gap-1">
          <span className="text-sm">⭐</span>
          <span
            className="text-sm font-bold"
            style={{ color: "oklch(0.85 0.17 88)" }}
          >
            {score * 10} pts
          </span>
        </div>
      </div>

      <div
        className="w-full h-2.5 rounded-full mb-5"
        style={{ background: "oklch(0.28 0.05 280)" }}
      >
        <motion.div
          className="h-full rounded-full"
          style={{
            background:
              "linear-gradient(90deg, oklch(0.85 0.17 88), oklch(0.78 0.20 80))",
          }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={q.id}
          initial={{ x: 60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -60, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="flex-1 flex flex-col"
        >
          <div className="game-card p-5 mb-5">
            <p className="font-display font-bold text-xl text-white text-center leading-snug">
              {q.q}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 flex-1">
            {q.options.map((opt, idx) => {
              let bg = "oklch(0.22 0.06 280 / 0.9)";
              let borderCol = "oklch(0.85 0.17 88 / 0.3)";

              if (selected !== null) {
                if (idx === q.answer) {
                  bg = "oklch(0.42 0.14 145 / 0.8)";
                  borderCol = "oklch(0.68 0.17 145)";
                } else if (idx === selected && idx !== q.answer) {
                  bg = "oklch(0.38 0.14 25 / 0.8)";
                  borderCol = "oklch(0.62 0.22 25)";
                }
              }

              return (
                <motion.button
                  type="button"
                  key={`${q.id}-opt-${idx}`}
                  data-ocid={OPTION_OCIDS[idx]}
                  onClick={() => handleAnswer(idx)}
                  disabled={selected !== null}
                  whileTap={selected === null ? { scale: 0.97 } : {}}
                  className={`rounded-2xl p-4 text-left font-bold text-base border-2 transition-all ${
                    shakeIdx === idx ? "animate-shake" : ""
                  } ${selected !== null && idx === q.answer ? "animate-bounce-in" : ""}`}
                  style={{
                    background: bg,
                    borderColor: borderCol,
                    color: "white",
                  }}
                >
                  <span className="mr-2 text-lg font-display">
                    {OPTION_LETTERS[idx]}.
                  </span>
                  {opt}
                  {selected !== null && idx === q.answer && (
                    <span className="ml-2">✅</span>
                  )}
                  {selected !== null &&
                    idx === selected &&
                    idx !== q.answer && <span className="ml-2">❌</span>}
                </motion.button>
              );
            })}
          </div>

          {selected !== null && (
            <motion.button
              type="button"
              data-ocid="quiz.next_button"
              onClick={handleNext}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="btn-gold w-full mt-4"
            >
              {current + 1 >= questions.length
                ? "🏁 See Results!"
                : "Next Question ➡️"}
            </motion.button>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
