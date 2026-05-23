export type ParameterDef = {
  name: string;
  label: string;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
  unit?: string;
};

export type IllusionCategory =
  | 'geometric'
  | 'color-contrast'
  | 'motion'
  | 'cognitive'
  | 'figure-ground';

export type RenderParams = {
  ctx: CanvasRenderingContext2D;
  params: Record<string, number>;
  reveal: boolean;
  width: number;
  height: number;
  isDark: boolean;
  frame?: number;
};

export type IllusionDef = {
  slug: string;
  name: string;
  category: IllusionCategory;
  tagline: string;
  description: string;
  scienceExplanation: string;
  discoveredBy: string;
  year: number;
  parameters: ParameterDef[];
  animated: boolean;
  render: (p: RenderParams) => void;
  quizQuestion: string;
  quizOptions: string[];
  quizCorrectIndex: number;
  quizExplanation: string;
};

export type QuizQuestion = {
  illusionSlug: string;
  illusionName: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export type QuizState = {
  questions: QuizQuestion[];
  currentIndex: number;
  answers: (number | null)[];
  timePerQuestion: number;
  startedAt: number;
};
