export interface MacroResult {
  tdee: number;
  deficit: number;
  targetCalories: number;
  protein: number;
  carbs: number;
  fats: number;
  proteinPercent: number;
  carbsPercent: number;
  fatsPercent: number;
}

export interface MealItem {
  name: string;
  quantity: string;
}

export interface Meal {
  name: string;
  time: string;
  icon: string;
  items: MealItem[];
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
}

export interface DayPlan {
  day: string;
  dayNumber: number;
  meals: Meal[];
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFats: number;
}

export interface Exercise {
  name: string;
  nameAr: string;
  sets: number;
  reps: string;
  rest: string;
}

export interface WorkoutDay {
  name: string;
  nameAr: string;
  day: string;
  color: string;
  exercises: Exercise[];
  focus: string;
}

export interface CardioDay {
  day: string;
  type: string;
  duration: string;
  intensity: string;
  notes: string;
}

export interface LearnCard {
  title: string;
  icon: string;
  color: string;
  content: string;
}

export type SectionType = 'home' | 'calculator' | 'meals' | 'workouts' | 'cardio' | 'learn';

export interface NavItem {
  id: SectionType;
  label: string;
  icon: string;
}
