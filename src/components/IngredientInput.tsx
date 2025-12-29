import { Plus, X } from 'lucide-react';
import { useState } from 'react';

interface IngredientInputProps {
  onSearch: (ingredients: string[]) => void;
}

export default function IngredientInput({ onSearch }: IngredientInputProps) {
  const [input, setInput] = useState('');
  const [ingredients, setIngredients] = useState<string[]>([]);

  const addIngredient = () => {
    const trimmed = input.trim();
    if (trimmed && !ingredients.includes(trimmed.toLowerCase())) {
      const newIngredients = [...ingredients, trimmed.toLowerCase()];
      setIngredients(newIngredients);
      setInput('');
    }
  };

  const removeIngredient = (index: number) => {
    setIngredients(ingredients.filter((_, i) => i !== index));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addIngredient();
    }
  };

  const handleSearch = () => {
    if (ingredients.length > 0) {
      onSearch(ingredients);
    }
  };

  return (
    <div className="w-full">
      <div className="flex gap-2 mb-3">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Add ingredient (e.g., chicken, rice, tomato)"
          className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
        />
        <button
          type="button"
          onClick={addIngredient}
          className="px-4 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl transition-colors duration-200 flex items-center gap-2 font-medium"
        >
          <Plus size={20} />
          Add
        </button>
      </div>

      {ingredients.length > 0 && (
        <div className="mb-4">
          <div className="flex flex-wrap gap-2 mb-3">
            {ingredients.map((ingredient, index) => (
              <span
                key={index}
                className="inline-flex items-center gap-2 px-3 py-2 bg-blue-100 text-blue-800 rounded-lg font-medium"
              >
                {ingredient}
                <button
                  onClick={() => removeIngredient(index)}
                  className="hover:bg-blue-200 rounded-full p-1 transition-colors"
                >
                  <X size={14} />
                </button>
              </span>
            ))}
          </div>
          <button
            onClick={handleSearch}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition-colors duration-200"
          >
            Find Matching Recipes ({ingredients.length} ingredients)
          </button>
        </div>
      )}
    </div>
  );
}
