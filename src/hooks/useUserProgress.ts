import { useCallback, useEffect, useState } from 'react';
import type { ExamAttempt, UserProgress } from '../types/g1';

const STORAGE_KEY = 'g1ace_progress_v1';

const todayKey = () => new Date().toISOString().slice(0, 10);

export const DEFAULT_PROGRESS: UserProgress = {
  completedModules: [],
  masteredSignIds: [],
  weakSignIds: [],
  answeredCorrectIds: [],
  missedQuestionIds: [],
  examHistory: [],
  studyDays: [],
  darkMode: false,
};

function loadProgress(): UserProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      completedModules: Array.isArray(parsed.completedModules) ? parsed.completedModules : [],
      masteredSignIds: Array.isArray(parsed.masteredSignIds) ? parsed.masteredSignIds : [],
      weakSignIds: Array.isArray(parsed.weakSignIds) ? parsed.weakSignIds : [],
      answeredCorrectIds: Array.isArray(parsed.answeredCorrectIds) ? parsed.answeredCorrectIds : [],
      missedQuestionIds: Array.isArray(parsed.missedQuestionIds) ? parsed.missedQuestionIds : [],
      examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
      studyDays: Array.isArray(parsed.studyDays) ? parsed.studyDays : [],
      darkMode: Boolean(parsed.darkMode),
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function useUserProgress() {
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  useEffect(() => {
    const root = document.documentElement;
    if (progress.darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [progress.darkMode]);

  const recordStudyDay = (days: string[]) => {
    const today = todayKey();
    return days.includes(today) ? days : [...days, today];
  };

  const toggleModuleComplete = useCallback((moduleId: string) => {
    setProgress((prev) => {
      const exists = prev.completedModules.includes(moduleId);
      return {
        ...prev,
        completedModules: exists
          ? prev.completedModules.filter((id) => id !== moduleId)
          : [...prev.completedModules, moduleId],
        studyDays: recordStudyDay(prev.studyDays),
      };
    });
  }, []);

  const markSignMastered = useCallback((signId: string, mastered: boolean) => {
    setProgress((prev) => {
      const masteredSignIds = mastered
        ? Array.from(new Set([...prev.masteredSignIds, signId]))
        : prev.masteredSignIds.filter((id) => id !== signId);
      const weakSignIds = mastered
        ? prev.weakSignIds.filter((id) => id !== signId)
        : Array.from(new Set([...prev.weakSignIds, signId]));
      return {
        ...prev,
        masteredSignIds,
        weakSignIds,
        studyDays: recordStudyDay(prev.studyDays),
      };
    });
  }, []);

  const recordQuestionOutcome = useCallback((questionId: string, isCorrect: boolean) => {
    setProgress((prev) => {
      const answeredCorrectIds = isCorrect
        ? Array.from(new Set([...prev.answeredCorrectIds, questionId]))
        : prev.answeredCorrectIds;
      const missedQuestionIds = isCorrect
        ? prev.missedQuestionIds.filter((id) => id !== questionId)
        : Array.from(new Set([...prev.missedQuestionIds, questionId]));
      return {
        ...prev,
        answeredCorrectIds,
        missedQuestionIds,
        studyDays: recordStudyDay(prev.studyDays),
      };
    });
  }, []);

  const recordExamAttempt = useCallback(
    (attempt: ExamAttempt, correctIds: string[], missedIds: string[]) => {
      setProgress((prev) => {
        const correctSet = new Set([...prev.answeredCorrectIds, ...correctIds]);
        const missedSet = new Set(prev.missedQuestionIds);
        for (const id of correctIds) missedSet.delete(id);
        for (const id of missedIds) missedSet.add(id);

        return {
          ...prev,
          answeredCorrectIds: Array.from(correctSet),
          missedQuestionIds: Array.from(missedSet),
          examHistory: [attempt, ...prev.examHistory].slice(0, 25),
          studyDays: recordStudyDay(prev.studyDays),
        };
      });
    },
    []
  );

  const toggleDarkMode = useCallback(() => {
    setProgress((prev) => ({ ...prev, darkMode: !prev.darkMode }));
  }, []);

  const resetProgress = useCallback(() => {
    setProgress((prev) => ({ ...DEFAULT_PROGRESS, darkMode: prev.darkMode }));
  }, []);

  return {
    progress,
    toggleModuleComplete,
    markSignMastered,
    recordQuestionOutcome,
    recordExamAttempt,
    toggleDarkMode,
    resetProgress,
  };
}
