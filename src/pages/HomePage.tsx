import { useState } from 'react';
import { ChefHat } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import IngredientInput from '../components/IngredientInput';
import RecipeCard from '../components/RecipeCard';
import { recipes } from '../data/recipes';

interface HomePageProps {
  onRecipeClick: (id: number) => void;
  onSearchByName: (query: string) => void;
  onSearchByIngredients: (ingredients: string[]) => void;
}

export default function HomePage({ onRecipeClick, onSearchByName, onSearchByIngredients }: HomePageProps) {
  const [searchMode, setSearchMode] = useState<'name' | 'ingredients'>('name');

  const cuisineTags = ['indian', 'italian', 'chinese', 'dessert'];
  const featuredRecipes = recipes.slice(0, 6);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <ChefHat size={48} className="text-blue-600" />
            <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              Recipe Finder
            </h1>
          </div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover delicious recipes from around the world. Search by name or ingredients you have.
          </p>
        </div>

        <div className="max-w-3xl mx-auto mb-12">
          <div className="flex gap-4 mb-6 justify-center">
            <button
              onClick={() => setSearchMode('name')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${
                searchMode === 'name'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-blue-300'
              }`}
            >
              Search by Name
            </button>
            <button
              onClick={() => setSearchMode('ingredients')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${
                searchMode === 'ingredients'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-blue-300'
              }`}
            >
              Search by Ingredients
            </button>
          </div>

          {searchMode === 'name' ? (
            <SearchBar onSearch={onSearchByName} placeholder="Search for a recipe..." />
          ) : (
            <IngredientInput onSearch={onSearchByIngredients} />
          )}
        </div>

        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Browse by Cuisine</h2>
          <div className="flex flex-wrap gap-3">
            {cuisineTags.map(tag => (
              <button
                key={tag}
                onClick={() => onSearchByName(tag)}
                className="px-6 py-3 bg-white border-2 border-gray-200 hover:border-blue-500 hover:bg-blue-50 rounded-xl font-semibold text-gray-700 hover:text-blue-700 transition-all duration-200 capitalize"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Featured Recipes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredRecipes.map(recipe => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                onClick={() => onRecipeClick(recipe.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
