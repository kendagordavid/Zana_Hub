import { describe, expect, it } from "vitest";
import {
  completeLesson,
  emptyProgress,
  getBadges,
  getLevel,
  getStreak,
  parseProgress,
  recordQuiz,
} from "./learning-progress";

const today = new Date("2026-10-27T12:00:00Z");

describe("getLevel", () => {
  it("starts at level 1 and needs 100 XP more per level", () => {
    expect(getLevel(0)).toMatchObject({ level: 1, xpIntoLevel: 0, xpForNextLevel: 100 });
    expect(getLevel(100)).toMatchObject({ level: 2, xpIntoLevel: 0, xpForNextLevel: 200 });
    expect(getLevel(350)).toMatchObject({ level: 3, xpIntoLevel: 50, xpForNextLevel: 300 });
  });
});

describe("getStreak", () => {
  it("counts consecutive days ending today", () => {
    expect(getStreak(["2026-10-25", "2026-10-26", "2026-10-27"], today)).toBe(3);
  });

  it("keeps yesterday's streak alive until today ends", () => {
    expect(getStreak(["2026-10-25", "2026-10-26"], today)).toBe(2);
  });

  it("resets after a missed day", () => {
    expect(getStreak(["2026-10-24", "2026-10-25"], today)).toBe(0);
  });
});

describe("completeLesson", () => {
  it("awards XP once per lesson", () => {
    const first = completeLesson(emptyProgress, "lesson-a", today);
    expect(first.xpGained).toBe(50);
    expect(first.progress.activeDays).toEqual(["2026-10-27"]);
    const again = completeLesson(first.progress, "lesson-a", today);
    expect(again.xpGained).toBe(0);
    expect(again.progress.xp).toBe(50);
  });
});

describe("recordQuiz", () => {
  it("awards a perfect bonus and only XP for improvements on retakes", () => {
    const partial = recordQuiz(emptyProgress, "lesson-a", 2, 3, today);
    expect(partial.xpGained).toBe(20);
    const worse = recordQuiz(partial.progress, "lesson-a", 1, 3, today);
    expect(worse.xpGained).toBe(0);
    expect(worse.progress.quizScores["lesson-a"].best).toBe(2);
    const perfect = recordQuiz(worse.progress, "lesson-a", 3, 3, today);
    expect(perfect.xpGained).toBe(35);
    expect(getBadges(perfect.progress, today).find((b) => b.id === "flawless")?.earned).toBe(true);
  });
});

describe("parseProgress", () => {
  it("falls back to empty progress on bad data", () => {
    expect(parseProgress(null)).toEqual(emptyProgress);
    expect(parseProgress("{not json")).toEqual(emptyProgress);
    expect(parseProgress('{"xp":"lots"}').xp).toBe(0);
  });
});
