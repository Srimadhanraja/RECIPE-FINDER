import { Clock, ChefHat } from 'lucide-react';

interface Recipe {
  id: number;
  name: string;
  prepTime: number;
  cookTime: number;
  totalTime: number;
  difficulty: string;
  tags: string[];
  ingredients: { name: string; quantity: string }[];
}

interface RecipeCardProps {
  recipe: Recipe;
  onClick: () => void;
  matchPercentage?: number;
  missingIngredients?: string[];
}

export default function RecipeCard({ recipe, onClick, matchPercentage, missingIngredients }: RecipeCardProps) {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case 'easy':
        return 'bg-green-100 text-green-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'hard':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden border border-gray-100 hover:border-blue-300 hover:scale-[1.02]"
    >
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-bold text-gray-900 flex-1 pr-2">{recipe.name}</h3>
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getDifficultyColor(recipe.difficulty)}`}>
            {recipe.difficulty}
          </span>
        </div>

        <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
          <div className="flex items-center gap-1">
            <Clock size={16} />
            <span>{recipe.totalTime} min</span>
          </div>
          <div className="flex items-center gap-1">
            <ChefHat size={16} />
            <span>{recipe.ingredients.length} ingredients</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {recipe.tags.slice(0, 3).map((tag, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-blue-50 text-blue-700 rounded-md text-xs font-medium"
            >
              {tag}
            </span>
          ))}
        </div>

        {matchPercentage !== undefined && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold text-gray-700">Match</span>
              <span className="text-sm font-bold text-blue-600">{matchPercentage}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all duration-500"
                style={{ width: `${matchPercentage}%` }}
              />
            </div>
            {missingIngredients && missingIngredients.length > 0 && (
              <p className="text-xs text-gray-500 mt-2">
                Missing: {missingIngredients.slice(0, 3).join(', ')}
                {missingIngredients.length > 3 && ` +${missingIngredients.length - 3} more`}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
