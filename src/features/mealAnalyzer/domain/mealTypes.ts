export interface NutrientRadarData {
  proteinScore: number; // 0 - 100
  carbsScore: number; // 0 - 100
  fatsScore: number; // 0 - 100
  fiberScore: number; // 0 - 100
  vitaminIndex: number; // 0 - 100
  mineralIndex: number; // 0 - 100
}

export interface NutrientItem {
  name: string;
  percentRdi: number; // % of Recommended Daily Intake
  status: 'optimal' | 'moderate' | 'low';
}

export interface MealAnalysisResult {
  id: string;
  mealTitle: string;
  mealQualityScore: number; // 0 - 100
  macroScore: number; // 0 - 100
  microScore: number; // 0 - 100
  fiberScore: number; // 0 - 100
  fiberGrams: number;
  sugarScore: number; // 0 - 100 (Higher is lower sugar / better)
  sugarGrams: number;
  hydrationContributionMl: number;
  macros: {
    proteinGrams: number;
    carbsGrams: number;
    fatGrams: number;
    totalCalories: number;
  };
  vitaminsEstimate: NutrientItem[];
  mineralsEstimate: NutrientItem[];
  radarDistribution: NutrientRadarData;
  aiSuggestions: string[];
  createdAt: string;
}
