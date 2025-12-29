import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import RecipeCard from '../components/RecipeCard';
import Pagination from '../components/Pagination';
import { paginateRecipes, getTotalPages } from '../utils/recipeUtils';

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
  matchPercentage?: number;
  missingIngredients?: string[];
}

interface SearchResultsPageProps {
  results: MatchResult[];
  searchType: 'name' | 'ingredients';
  searchQuery?: string;
  onRecipeClick: (id: number) => void;
  onBack: () => void;
}

export default function SearchResultsPage({
  results,
  searchType,
  searchQuery,
  onRecipeClick,
  onBack
}: SearchResultsPageProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const totalPages = getTotalPages(results.length, itemsPerPage);
  const paginatedResults = paginateRecipes(results, currentPage, itemsPerPage);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4 py-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold mb-6 transition-colors"
        >
          <ArrowLeft size={20} />
          Back to Home
        </button>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {searchType === 'name' ? 'Search Results' : 'Matching Recipes'}
          </h1>
          {searchQuery && (
            <p className="text-gray-600">
              {searchType === 'name' ? `Showing results for "${searchQuery}"` : `Based on your ingredients`}
            </p>
          )}
          <p className="text-gray-500 mt-2">
            Found {results.length} {results.length === 1 ? 'recipe' : 'recipes'}
          </p>
        </div>

        {results.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-2xl text-gray-600 mb-4">No recipes found</p>
            <p className="text-gray-500">Try different search terms or ingredients</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {paginatedResults.map(result => (
                <RecipeCard
                  key={result.recipe.id}
                  recipe={result.recipe}
                  onClick={() => onRecipeClick(result.recipe.id)}
                  matchPercentage={result.matchPercentage}
                  missingIngredients={result.missingIngredients}
                />
              ))}
            </div>

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </>
        )}
      </div>
    </div>
  );
}
