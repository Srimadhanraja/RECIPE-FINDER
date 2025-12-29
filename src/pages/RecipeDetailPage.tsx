import { ArrowLeft, Clock, ChefHat, Video } from 'lucide-react';
import ResponsiveYouTube from '../components/ResponsiveYouTube';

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

interface RecipeDetailPageProps {
  recipe: Recipe;
  onBack: () => void;
}

export default function RecipeDetailPage({ recipe, onBack }: RecipeDetailPageProps) {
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
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold mb-6 transition-colors"
        >
          <ArrowLeft size={20} />
          Back to Results
        </button>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
              <h1 className="text-4xl font-bold text-gray-900">{recipe.name}</h1>
              <span className={`px-4 py-2 rounded-full text-sm font-semibold ${getDifficultyColor(recipe.difficulty)}`}>
                {recipe.difficulty}
              </span>
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              {recipe.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium capitalize"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 p-6 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <Clock className="text-blue-600" size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Prep Time</p>
                  <p className="text-lg font-bold text-gray-900">{recipe.prepTime} min</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <Clock className="text-blue-600" size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Cook Time</p>
                  <p className="text-lg font-bold text-gray-900">{recipe.cookTime} min</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <ChefHat className="text-blue-600" size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Total Time</p>
                  <p className="text-lg font-bold text-gray-900">{recipe.totalTime} min</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Ingredients</h2>
                <ul className="space-y-3">
                  {recipe.ingredients.map((ingredient, index) => (
                    <li
                      key={index}
                      className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                      <span className="font-medium text-gray-900">{ingredient.quantity}</span>
                      <span className="text-gray-700 capitalize">{ingredient.name}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Instructions</h2>
                <ol className="space-y-4">
                  {recipe.steps.map((step, index) => (
                    <li key={index} className="flex gap-4">
                      <span className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                        {index + 1}
                      </span>
                      <p className="text-gray-700 pt-1">{step}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {recipe.videoUrl && (
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Video className="text-blue-600" size={24} />
                  <h2 className="text-2xl font-bold text-gray-900">Video Tutorial</h2>
                </div>
                <ResponsiveYouTube url={recipe.videoUrl} title={`${recipe.name} tutorial`} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
