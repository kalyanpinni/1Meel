export type NutritionRow = { nutrient: string; per100g: string; perServing: string; rda?: string };
export type ApprovedNutrition = { serving: string; energy: string; protein: string; fibre: string; fat: string; energyAndMacros: NutritionRow[]; vitamins: NutritionRow[]; minerals: NutritionRow[]; ingredients: string; allergens: string; warnings: string; approvedPdf?: string };
// PT-001: supply only verified public product-label data after medical/regulatory sign-off.
export function getApprovedNutrition(): ApprovedNutrition | null { return null; }
