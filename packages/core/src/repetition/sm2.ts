import type { ReviewQuality, ReviewResult, SM2Params } from "./types";

function qualityToScore(quality: ReviewQuality): number {
  switch (quality) {
    case "again": return 1;
    case "hard": return 2;
    case "good": return 4;
    case "easy": return 5;
  }
}

function calculateNextInterval(
  quality: ReviewQuality,
  currentInterval: number,
  easeFactor: number
): number {
  if (quality === "again") {
    return 1;
  }

  if (currentInterval === 0) {
    return quality === "easy" ? 4 : 1;
  }

  if (currentInterval === 1) {
    return quality === "easy" ? 6 : 6;
  }

  return Math.round(currentInterval * easeFactor);
}

function calculateEaseFactor(
  quality: ReviewQuality,
  currentEaseFactor: number
): number {
  const q = qualityToScore(quality);
  const newEF = currentEaseFactor + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
  return Math.max(1.3, Math.min(2.5, newEF));
}

function calculateNextReviewDate(intervalDays: number): string {
  const nextDate = new Date();
  nextDate.setDate(nextDate.getDate() + intervalDays);
  nextDate.setHours(0, 0, 0, 0);
  return nextDate.toISOString();
}

export function sm2(params: SM2Params): ReviewResult {
  const { quality, interval, easeFactor, repetitions } = params;

  let newRepetitions: number;
  let newInterval: number;
  let newEaseFactor: number;

  if (quality === "again") {
    newRepetitions = 0;
    newInterval = 1;
    newEaseFactor = Math.max(1.3, easeFactor - 0.2);
  } else {
    newRepetitions = repetitions + 1;
    newInterval = calculateNextInterval(quality, interval, easeFactor);
    newEaseFactor = calculateEaseFactor(quality, easeFactor);
  }

  return {
    interval: newInterval,
    easeFactor: newEaseFactor,
    repetitions: newRepetitions,
    nextReview: calculateNextReviewDate(newInterval),
  };
}

export function isMastered(repetitions: number): boolean {
  return repetitions >= 7;
}
