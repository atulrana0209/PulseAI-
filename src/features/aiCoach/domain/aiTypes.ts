export interface AiAnalysisResult {
  id: string;
  title: string;
  summary: string;
  type?: 'meal' | 'posture';
  macros?: {
    proteinGrams: number;
    carbsGrams: number;
    fatGrams: number;
    totalCalories: number;
  };
  postureScore?: number; // e.g. 94% alignment
  jointAngles?: {
    neckFlexionDeg: number;
    spineAngleDeg: number;
    shoulderSymmetryPercent: number;
  };
  recommendations: string[];
  createdAt: string;
}

export interface AnalyzeImageInput {
  imageUri: string;
  prompt: string;
  mode?: 'meal' | 'posture';
}
