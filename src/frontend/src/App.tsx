import { Toaster } from "@/components/ui/sonner";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useState } from "react";
import { getLevelName, useGameState } from "./hooks/useGameState";
import DuasScreen from "./pages/DuasScreen";
import GoodDeedsScreen from "./pages/GoodDeedsScreen";
import HomeScreen from "./pages/HomeScreen";
import QuizScreen from "./pages/QuizScreen";
import WordMatchScreen from "./pages/WordMatchScreen";

type Screen = "home" | "quiz" | "wordmatch" | "deeds" | "duas";

const NAV_ITEMS = [
  { id: "home" as Screen, emoji: "🏠", label: "Home", ocid: "nav.home_button" },
  { id: "quiz" as Screen, emoji: "🧠", label: "Quiz", ocid: "nav.quiz_button" },
  {
    id: "wordmatch" as Screen,
    emoji: "🔤",
    label: "Match",
    ocid: "nav.wordmatch_button",
  },
  {
    id: "deeds" as Screen,
    emoji: "⭐",
    label: "Deeds",
    ocid: "nav.deeds_button",
  },
  { id: "duas" as Screen, emoji: "🤲", label: "Duas", ocid: "nav.duas_button" },
];

const BG_STARS = [
  { w: 1, h: 1, top: 10, left: 18, op: 0.16, dur: 2.0, delay: 0.0 },
  { w: 2, h: 2, top: 24, left: 71, op: 0.22, dur: 2.7, delay: 0.6 },
  { w: 1, h: 1, top: 38, left: 34, op: 0.12, dur: 3.1, delay: 1.2 },
  { w: 3, h: 3, top: 52, left: 87, op: 0.28, dur: 2.4, delay: 0.3 },
  { w: 2, h: 2, top: 63, left: 12, op: 0.18, dur: 2.8, delay: 0.9 },
  { w: 1, h: 1, top: 75, left: 56, op: 0.14, dur: 3.4, delay: 1.5 },
  { w: 2, h: 2, top: 83, left: 77, op: 0.2, dur: 2.1, delay: 0.4 },
  { w: 1, h: 1, top: 91, left: 42, op: 0.1, dur: 2.9, delay: 1.1 },
  { w: 3, h: 3, top: 17, left: 93, op: 0.24, dur: 2.5, delay: 0.7 },
  { w: 1, h: 1, top: 46, left: 5, op: 0.16, dur: 3.0, delay: 1.8 },
  { w: 2, h: 2, top: 58, left: 63, op: 0.2, dur: 2.3, delay: 0.2 },
  { w: 1, h: 1, top: 69, left: 28, op: 0.12, dur: 3.2, delay: 1.4 },
  { w: 2, h: 2, top: 7, left: 48, op: 0.18, dur: 2.6, delay: 0.8 },
  { w: 1, h: 1, top: 32, left: 82, op: 0.14, dur: 2.2, delay: 1.7 },
  { w: 3, h: 3, top: 88, left: 22, op: 0.22, dur: 2.7, delay: 0.5 },
  { w: 1, h: 1, top: 43, left: 97, op: 0.1, dur: 3.3, delay: 1.3 },
  { w: 2, h: 2, top: 77, left: 38, op: 0.16, dur: 2.0, delay: 0.1 },
  { w: 1, h: 1, top: 21, left: 60, op: 0.12, dur: 3.1, delay: 2.0 },
  { w: 2, h: 2, top: 55, left: 15, op: 0.18, dur: 2.4, delay: 0.6 },
  { w: 1, h: 1, top: 95, left: 68, op: 0.14, dur: 2.8, delay: 1.6 },
];

function getLevelColor(level: number): string {
  if (level >= 5) return "oklch(0.85 0.17 88)";
  if (level >= 4) return "oklch(0.75 0.18 280)";
  if (level >= 3) return "oklch(0.70 0.14 195)";
  if (level >= 2) return "oklch(0.68 0.17 145)";
  return "oklch(0.72 0.05 280)";
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const {
    state,
    addStars,
    addBadge,
    completeQuiz,
    addDeedToday,
    resetDeeds,
    learnDua,
    completeWordMatch,
  } = useGameState();

  const handleNavigate = useCallback((s: string) => {
    setScreen(s as Screen);
  }, []);

  return (
    <div
      className="flex justify-center items-start min-h-dvh"
      style={{
        background:
          "linear-gradient(160deg, oklch(0.12 0.08 295) 0%, oklch(0.15 0.07 285) 100%)",
      }}
    >
      <div
        className="relative flex flex-col w-full max-w-[480px] min-h-dvh"
        style={{
          background:
            "linear-gradient(180deg, oklch(0.14 0.08 290) 0%, oklch(0.16 0.07 285) 100%)",
        }}
      >
        {/* Stars background decoration */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {BG_STARS.map((s) => (
            <div
              key={`star-${s.top}-${s.left}`}
              className="absolute rounded-full bg-white"
              style={{
                width: `${s.w}px`,
                height: `${s.h}px`,
                top: `${s.top}%`,
                left: `${s.left}%`,
                opacity: s.op,
                animation: `twinkle ${s.dur}s ease-in-out infinite`,
                animationDelay: `${s.delay}s`,
              }}
            />
          ))}
        </div>

        {/* TOP HEADER */}
        <header
          className="sticky top-0 z-50 flex items-center justify-between px-4 py-2.5"
          style={{
            background: "oklch(0.12 0.09 285 / 0.95)",
            borderBottom: "1px solid oklch(0.85 0.17 88 / 0.2)",
            backdropFilter: "blur(12px)",
          }}
        >
          <div className="flex items-center gap-2">
            <span className="text-lg">☪️</span>
            <span className="font-display font-black text-sm text-white">
              Little Muslim Explorer
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div
              data-ocid="rewards.stars_display"
              className="flex items-center gap-1 rounded-full px-3 py-1"
              style={{
                background: "oklch(0.28 0.10 88 / 0.6)",
                border: "1px solid oklch(0.85 0.17 88 / 0.4)",
              }}
            >
              <span className="text-sm">⭐</span>
              <span
                className="font-display font-black text-sm"
                style={{ color: "oklch(0.85 0.17 88)" }}
              >
                {state.stars}
              </span>
            </div>
            <div
              data-ocid="rewards.level_display"
              className="flex items-center gap-1 rounded-full px-3 py-1"
              style={{
                background: "oklch(0.22 0.06 280 / 0.8)",
                border: `1px solid ${getLevelColor(state.level)}40`,
              }}
            >
              <span
                className="text-xs font-bold"
                style={{ color: getLevelColor(state.level) }}
              >
                Lv.{state.level}
              </span>
              <span className="text-xs text-white/70 hidden sm:inline">
                {getLevelName(state.level)}
              </span>
            </div>
          </div>
        </header>

        {/* MAIN CONTENT */}
        <main
          className="flex-1 overflow-y-auto scrollbar-hide"
          style={{ paddingBottom: "80px" }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={screen}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              className="min-h-full"
            >
              {screen === "home" && (
                <HomeScreen state={state} onNavigate={handleNavigate} />
              )}
              {screen === "quiz" && (
                <QuizScreen
                  state={state}
                  onAddStars={addStars}
                  onAddBadge={addBadge}
                  onCompleteQuiz={completeQuiz}
                />
              )}
              {screen === "wordmatch" && (
                <WordMatchScreen
                  state={state}
                  onAddStars={addStars}
                  onAddBadge={addBadge}
                  onCompleteWordMatch={completeWordMatch}
                />
              )}
              {screen === "deeds" && (
                <GoodDeedsScreen
                  state={state}
                  onAddStars={addStars}
                  onAddBadge={addBadge}
                  onAddDeed={addDeedToday}
                  onResetDeeds={resetDeeds}
                />
              )}
              {screen === "duas" && (
                <DuasScreen
                  state={state}
                  onAddStars={addStars}
                  onAddBadge={addBadge}
                  onLearnDua={learnDua}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* BOTTOM NAV */}
        <nav
          className="bottom-nav fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] z-50"
          style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
        >
          <div className="flex items-stretch">
            {NAV_ITEMS.map((item) => {
              const isActive = screen === item.id;
              return (
                <button
                  type="button"
                  key={item.id}
                  data-ocid={item.ocid}
                  onClick={() => setScreen(item.id)}
                  className="flex-1 flex flex-col items-center justify-center py-2.5 gap-0.5 transition-all min-h-[60px] relative"
                >
                  {isActive && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute inset-x-2 inset-y-1 rounded-xl"
                      style={{ background: "oklch(0.85 0.17 88 / 0.15)" }}
                    />
                  )}
                  <span className="text-xl relative z-10">{item.emoji}</span>
                  <span
                    className="text-xs font-bold relative z-10 transition-colors"
                    style={{
                      color: isActive
                        ? "oklch(0.85 0.17 88)"
                        : "oklch(0.55 0.04 280)",
                    }}
                  >
                    {item.label}
                  </span>
                  {isActive && (
                    <motion.div
                      layoutId="nav-dot"
                      className="absolute bottom-1 w-1 h-1 rounded-full"
                      style={{ background: "oklch(0.85 0.17 88)" }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      </div>

      <Toaster />
    </div>
  );
}
