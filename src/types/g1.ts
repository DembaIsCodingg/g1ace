export type AppTab = 'dashboard' | 'learn' | 'signs' | 'exam' | 'cheatsheet';

export type SignCategory =
  | 'regulatory'
  | 'warning'
  | 'temporary'
  | 'information'
  | 'hov-special'
  | 'signals-markings';

export interface RoadSign {
  id: string;
  name: string;
  category: SignCategory;
  shape: string;
  color: string;
  summary: string;
  whatToDo: string;
  testTip: string;
  mtoSection: string;
  mtoUrl: string;
}

export interface QuizQuestion {
  id: string;
  section: 'signs' | 'rules';
  topic: string;
  signId?: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  mtoChapter: string;
  mtoUrl: string;
  isOfficialSample?: boolean;
}

export interface LessonCallout {
  type: 'tip' | 'warning' | 'number' | 'rule';
  title: string;
  text: string;
}

export interface LessonSection {
  heading: string;
  summary: string;
  bullets: string[];
  callout?: LessonCallout;
}

export interface HandbookModule {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  readMinutes: number;
  examWeight: 'High' | 'Very High' | 'Medium';
  mtoChapterTitle: string;
  mtoUrl: string;
  keyTakeaways: string[];
  sections: LessonSection[];
  interactiveWidget?: 'hill-parking' | 'demerit-lookup' | 'g1-g2-compare';
  quickCheckQuestionIds: string[];
}

export interface ExamAttempt {
  id: string;
  dateIso: string;
  mode: 'full-g1' | 'signs-only' | 'rules-only' | 'weak-spots' | 'quick-10';
  signsCorrect: number;
  signsTotal: number;
  rulesCorrect: number;
  rulesTotal: number;
  passed: boolean;
  durationSec: number;
}

export interface UserProgress {
  completedModules: string[];
  masteredSignIds: string[];
  weakSignIds: string[];
  answeredCorrectIds: string[];
  missedQuestionIds: string[];
  examHistory: ExamAttempt[];
  studyDays: string[];
  darkMode: boolean;
}

export interface CheatNumberItem {
  id: string;
  value: string;
  label: string;
  detail: string;
  category: 'Licensing' | 'Distances' | 'Speed & Stopping' | 'Penalties & Reporting';
  mtoSection: string;
}

export interface DemeritEntry {
  points: 2 | 3 | 4 | 5 | 6 | 7;
  offence: string;
  noviceEscalating: boolean;
  note?: string;
}
