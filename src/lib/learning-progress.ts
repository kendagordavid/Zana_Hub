export type LearningProgress = {
  completedLessons: string[];
  quizScores: Record<string, { best: number; total: number }>;
  xp: number;
  activeDays: string[];
};

export const emptyProgress: LearningProgress = {
  completedLessons: [],
  quizScores: {},
  xp: 0,
  activeDays: [],
};

export const XP_PER_LESSON = 50;
export const XP_PER_CORRECT_ANSWER = 10;
export const XP_PERFECT_QUIZ_BONUS = 25;

const LEVEL_TITLES = [
  "Apprentice",
  "Wiring Rookie",
  "Field Technician",
  "Systems Installer",
  "Automation Pro",
  "Master Engineer",
];

/** Each level needs 100 XP more than the last: 100, 200, 300… */
export function getLevel(xp: number) {
  let level = 1;
  let floor = 0;
  let step = 100;
  while (xp >= floor + step) {
    floor += step;
    level += 1;
    step += 100;
  }
  return {
    level,
    title: LEVEL_TITLES[Math.min(level - 1, LEVEL_TITLES.length - 1)],
    xpIntoLevel: xp - floor,
    xpForNextLevel: step,
  };
}

export function toDayKey(date: Date) {
  return date.toISOString().slice(0, 10);
}

/** Consecutive active days ending today (or yesterday, so a streak survives until midnight). */
export function getStreak(activeDays: string[], today = new Date()) {
  const days = new Set(activeDays);
  const cursor = new Date(today);
  if (!days.has(toDayKey(cursor))) {
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }
  let streak = 0;
  while (days.has(toDayKey(cursor))) {
    streak += 1;
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }
  return streak;
}

function markActive(progress: LearningProgress, today: Date) {
  const key = toDayKey(today);
  return progress.activeDays.includes(key)
    ? progress.activeDays
    : [...progress.activeDays, key];
}

export function completeLesson(
  progress: LearningProgress,
  lessonId: string,
  today = new Date(),
): { progress: LearningProgress; xpGained: number } {
  if (progress.completedLessons.includes(lessonId)) {
    return { progress, xpGained: 0 };
  }
  return {
    progress: {
      ...progress,
      completedLessons: [...progress.completedLessons, lessonId],
      xp: progress.xp + XP_PER_LESSON,
      activeDays: markActive(progress, today),
    },
    xpGained: XP_PER_LESSON,
  };
}

/** Only improvements over a previous best score earn XP, so retakes can't be farmed. */
export function recordQuiz(
  progress: LearningProgress,
  lessonId: string,
  correct: number,
  total: number,
  today = new Date(),
): { progress: LearningProgress; xpGained: number } {
  const xpFor = (score: number) =>
    score * XP_PER_CORRECT_ANSWER +
    (score === total ? XP_PERFECT_QUIZ_BONUS : 0);
  const previous = progress.quizScores[lessonId]?.best;
  const xpGained = Math.max(
    0,
    xpFor(correct) - (previous === undefined ? 0 : xpFor(previous)),
  );
  return {
    progress: {
      ...progress,
      quizScores: {
        ...progress.quizScores,
        [lessonId]: { best: Math.max(correct, previous ?? 0), total },
      },
      xp: progress.xp + xpGained,
      activeDays: markActive(progress, today),
    },
    xpGained,
  };
}

export type Badge = {
  id: string;
  title: string;
  description: string;
  earned: boolean;
};

export function getBadges(progress: LearningProgress, today = new Date()): Badge[] {
  const quizzes = Object.values(progress.quizScores);
  return [
    {
      id: "first-spark",
      title: "First Spark",
      description: "Complete your first lesson",
      earned: progress.completedLessons.length >= 1,
    },
    {
      id: "sharp-mind",
      title: "Sharp Mind",
      description: "Take your first knowledge check",
      earned: quizzes.length >= 1,
    },
    {
      id: "flawless",
      title: "Flawless Circuit",
      description: "Score 100% on a knowledge check",
      earned: quizzes.some((quiz) => quiz.best === quiz.total),
    },
    {
      id: "on-a-roll",
      title: "On a Roll",
      description: "Learn 3 days in a row",
      earned: getStreak(progress.activeDays, today) >= 3,
    },
    {
      id: "level-up",
      title: "Levelled Up",
      description: "Reach level 3",
      earned: getLevel(progress.xp).level >= 3,
    },
  ];
}

export function parseProgress(raw: string | null): LearningProgress {
  if (!raw) return emptyProgress;
  try {
    const parsed = JSON.parse(raw) as Partial<LearningProgress>;
    return {
      completedLessons: Array.isArray(parsed.completedLessons)
        ? parsed.completedLessons
        : [],
      quizScores:
        parsed.quizScores && typeof parsed.quizScores === "object"
          ? parsed.quizScores
          : {},
      xp: typeof parsed.xp === "number" ? parsed.xp : 0,
      activeDays: Array.isArray(parsed.activeDays) ? parsed.activeDays : [],
    };
  } catch {
    return emptyProgress;
  }
}
