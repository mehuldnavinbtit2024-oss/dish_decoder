export interface Nutrition {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fibre: number;
}

export interface Recipe {
  prepTime: string;
  ingredients: string[];
  instructions: string[];
}

export interface AnalysisResult {
  dishName: string;
  description: string;
  ingredients: string[];
  nutrition: Nutrition;
  recipe: Recipe;
  mode: 'demo' | 'gemini';
}

export type Page = 'home' | 'analyze' | 'about';
