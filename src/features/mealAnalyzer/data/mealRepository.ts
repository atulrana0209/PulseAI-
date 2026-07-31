import AsyncStorage from '@react-native-async-storage/async-storage';
import { MealAnalysisResult } from '../domain/mealTypes';

const MEAL_ANALYZER_CACHE_KEY = '@pulseai_meal_analyzer_cache';

const defaultMealResult: MealAnalysisResult = {
  id: 'meal_salmon_bowl_1',
  mealTitle: 'Grilled Atlantic Salmon & Wild Quinoa Bowl',
  mealQualityScore: 94,
  macroScore: 92,
  microScore: 86,
  fiberScore: 95,
  fiberGrams: 8.5,
  sugarScore: 98,
  sugarGrams: 3.2,
  hydrationContributionMl: 450,
  macros: {
    proteinGrams: 44,
    carbsGrams: 46,
    fatGrams: 16,
    totalCalories: 504,
  },
  vitaminsEstimate: [
    { name: 'Vitamin A', percentRdi: 85, status: 'optimal' },
    { name: 'Vitamin C', percentRdi: 120, status: 'optimal' },
    { name: 'Vitamin D', percentRdi: 65, status: 'moderate' },
    { name: 'Vitamin B12', percentRdi: 95, status: 'optimal' },
  ],
  mineralsEstimate: [
    { name: 'Iron', percentRdi: 75, status: 'optimal' },
    { name: 'Magnesium', percentRdi: 88, status: 'optimal' },
    { name: 'Zinc', percentRdi: 68, status: 'moderate' },
    { name: 'Potassium', percentRdi: 82, status: 'optimal' },
  ],
  radarDistribution: {
    proteinScore: 92,
    carbsScore: 85,
    fatsScore: 88,
    fiberScore: 95,
    vitaminIndex: 90,
    mineralIndex: 86,
  },
  aiSuggestions: [
    'Optimal 44g protein content provides ideal leucine threshold for post-workout MPS.',
    '450ml hydration contribution supports cellular rehydration.',
    'Low glycemic load prevents insulin spikes prior to evening recovery window.',
  ],
  createdAt: new Date().toISOString(),
};

export class MealRepository {
  async getLatestMeal(): Promise<MealAnalysisResult> {
    try {
      const cached = await AsyncStorage.getItem(MEAL_ANALYZER_CACHE_KEY);
      if (cached) {
        return JSON.parse(cached);
      }
    } catch (e) {
      console.warn('[MealRepository] Cache read error:', e);
    }

    await this.saveMeal(defaultMealResult);
    return defaultMealResult;
  }

  async saveMeal(meal: MealAnalysisResult): Promise<void> {
    try {
      await AsyncStorage.setItem(MEAL_ANALYZER_CACHE_KEY, JSON.stringify(meal));
    } catch (e) {
      console.error('[MealRepository] Cache write error:', e);
    }
  }

  async analyzeMealImage(imageUri: string, prompt?: string): Promise<MealAnalysisResult> {
    const meal: MealAnalysisResult = {
      ...defaultMealResult,
      id: `meal_${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    await this.saveMeal(meal);
    return meal;
  }
}

export const mealRepository = new MealRepository();
