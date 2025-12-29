interface Recipe {
  id: number;
  name: string;
  ingredients: { name: string; quantity: string }[];
  prepTime: number;
  cookTime: number;
  totalTime: number;
  difficulty: string;
  steps: string[];
  videoUrl: string;
  tags: string[];
}

interface MatchResult {
  recipe: Recipe;
  matchPercentage: number;
  missingIngredients: string[];
}

export function matchIngredients(userIngredients: string[], recipe: Recipe): MatchResult {
  const norm = (s: string) => s.toLowerCase().trim();
  const tokenize = (s: string) => norm(s).split(/[^a-z0-9]+/).filter(Boolean);

  // Normalize and dedupe provided ingredients tokens
  const providedTokens = Array.from(
    new Set(userIngredients.flatMap(tokenize))
  );

  // Normalize recipe ingredient names into token arrays
  const recipeIngTokens = recipe.ingredients.map(i => tokenize(i.name));

  // Count a match if any token in provided matches any token in the ingredient name
  let matchCount = 0;
  for (const ingTokens of recipeIngTokens) {
    const matched = ingTokens.some(t => providedTokens.includes(t));
    if (matched) matchCount += 1;
  }

  const totalNeeded = recipeIngTokens.length;

  const missing = recipeIngTokens
    .filter(ingTokens => !ingTokens.some(t => providedTokens.includes(t)))
    .map(tokens => tokens.join(' '));

  const matchPercentage = totalNeeded === 0 ? 0 : Math.round((matchCount / totalNeeded) * 100);

  return { recipe, matchPercentage, missingIngredients: missing };
}

export function searchRecipesByName(recipes: Recipe[], query: string): Recipe[] {
  const lowerQuery = query.toLowerCase().trim();
  if (!lowerQuery) return recipes;

  return recipes.filter(recipe =>
    recipe.name.toLowerCase().includes(lowerQuery) ||
    recipe.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
  );
}

export function searchRecipesByIngredients(recipes: Recipe[], ingredients: string[]): MatchResult[] {
  if (ingredients.length === 0) return [];

  // Compute matches first
  const results = recipes.map(recipe => matchIngredients(ingredients, recipe));

  // Enforce that all provided ingredients are present in the recipe's ingredients list (token-wise)
  const norm = (s: string) => s.toLowerCase().trim();
  const tokenize = (s: string) => norm(s).split(/[^a-z0-9]+/).filter(Boolean);
  const requiredTokens = Array.from(new Set(ingredients.flatMap(tokenize)));

  const filtered = results.filter(({ recipe }) => {
    const recipeTokens = new Set(
      recipe.ingredients.flatMap(i => tokenize(i.name))
    );
    // Every required token must be present in the recipe tokens
    return requiredTokens.every(t => recipeTokens.has(t));
  });

  return filtered.sort((a, b) => b.matchPercentage - a.matchPercentage);
}

export function getRecipesByTag(recipes: Recipe[], tag: string): Recipe[] {
  const t = tag.toLowerCase();
  return recipes.filter(recipe => recipe.tags.map(x => x.toLowerCase()).includes(t));
}

export function paginateRecipes<T>(items: T[], page: number, itemsPerPage: number): T[] {
  const startIndex = (page - 1) * itemsPerPage;
  return items.slice(startIndex, startIndex + itemsPerPage);
}

export function getTotalPages(totalItems: number, itemsPerPage: number): number {
  return Math.ceil(totalItems / itemsPerPage);
}
