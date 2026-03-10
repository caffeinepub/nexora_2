import { useCallback, useState } from "react";

export interface GameState {
  stars: number;
  level: number;
  badges: string[];
  quizCompleted: boolean;
  deedsToday: string[];
  duasLearned: string[];
  wordMatchCompleted: boolean;
}

const STORAGE_KEY = "little-muslim-explorer-state";

function computeLevel(stars: number): number {
  if (stars >= 500) return 5;
  if (stars >= 300) return 4;
  if (stars >= 150) return 3;
  if (stars >= 50) return 2;
  return 1;
}

const LEVEL_NAMES: Record<number, string> = {
  1: "Explorer",
  2: "Learner",
  3: "Scholar",
  4: "Hafiz",
  5: "Little Sheikh",
};

export function getLevelName(level: number): string {
  return LEVEL_NAMES[level] || "Explorer";
}

function loadState(): GameState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw) as Partial<GameState>;
    const stars = parsed.stars ?? 0;
    return {
      stars,
      level: computeLevel(stars),
      badges: parsed.badges ?? [],
      quizCompleted: parsed.quizCompleted ?? false,
      deedsToday: parsed.deedsToday ?? [],
      duasLearned: parsed.duasLearned ?? [],
      wordMatchCompleted: parsed.wordMatchCompleted ?? false,
    };
  } catch {
    return defaultState();
  }
}

function defaultState(): GameState {
  return {
    stars: 0,
    level: 1,
    badges: [],
    quizCompleted: false,
    deedsToday: [],
    duasLearned: [],
    wordMatchCompleted: false,
  };
}

function saveState(state: GameState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
}

export function useGameState() {
  const [state, setState] = useState<GameState>(loadState);

  const addStars = useCallback((amount: number) => {
    setState((prev) => {
      const newStars = prev.stars + amount;
      const newState = {
        ...prev,
        stars: newStars,
        level: computeLevel(newStars),
      };
      saveState(newState);
      return newState;
    });
  }, []);

  const addBadge = useCallback((badge: string) => {
    setState((prev) => {
      if (prev.badges.includes(badge)) return prev;
      const newState = { ...prev, badges: [...prev.badges, badge] };
      saveState(newState);
      return newState;
    });
  }, []);

  const completeQuiz = useCallback(() => {
    setState((prev) => {
      const newState = { ...prev, quizCompleted: true };
      saveState(newState);
      return newState;
    });
  }, []);

  const addDeedToday = useCallback((deedId: string) => {
    setState((prev) => {
      if (prev.deedsToday.includes(deedId)) return prev;
      const newState = { ...prev, deedsToday: [...prev.deedsToday, deedId] };
      saveState(newState);
      return newState;
    });
  }, []);

  const resetDeeds = useCallback(() => {
    setState((prev) => {
      const newState = { ...prev, deedsToday: [] };
      saveState(newState);
      return newState;
    });
  }, []);

  const learnDua = useCallback((duaId: string) => {
    setState((prev) => {
      if (prev.duasLearned.includes(duaId)) return prev;
      const newState = { ...prev, duasLearned: [...prev.duasLearned, duaId] };
      saveState(newState);
      return newState;
    });
  }, []);

  const completeWordMatch = useCallback(() => {
    setState((prev) => {
      const newState = { ...prev, wordMatchCompleted: true };
      saveState(newState);
      return newState;
    });
  }, []);

  return {
    state,
    addStars,
    addBadge,
    completeQuiz,
    addDeedToday,
    resetDeeds,
    learnDua,
    completeWordMatch,
  };
}
