import { useState, useEffect } from 'react';
import { Plus, CreditCard as Edit, Trash2, LogOut, X } from 'lucide-react';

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

interface AdminDashboardProps {
  recipes: Recipe[];
  onAddRecipe: (recipe: Recipe) => void;
  onEditRecipe: (recipe: Recipe) => void;
  onDeleteRecipe: (id: number) => void;
  onLogout: () => void;
}

export default function AdminDashboard({
  recipes,
  onAddRecipe,
  onEditRecipe,
  onDeleteRecipe,
  onLogout
}: AdminDashboardProps) {
  const [showForm, setShowForm] = useState(false);
  const [editingRecipe, setEditingRecipe] = useState<Recipe | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    ingredients: '',
    prepTime: '',
    cookTime: '',
    difficulty: 'easy',
    steps: '',
    videoUrl: '',
    tags: ''
  });

  useEffect(() => {
    if (editingRecipe) {
      setFormData({
        name: editingRecipe.name,
        ingredients: editingRecipe.ingredients.map(i => `${i.name},${i.quantity}`).join('\n'),
        prepTime: editingRecipe.prepTime.toString(),
        cookTime: editingRecipe.cookTime.toString(),
        difficulty: editingRecipe.difficulty,
        steps: editingRecipe.steps.join('\n'),
        videoUrl: editingRecipe.videoUrl,
        tags: editingRecipe.tags.join(', ')
      });
      setShowForm(true);
    }
  }, [editingRecipe]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const ingredients = formData.ingredients
      .split('\n')
      .filter(line => line.trim())
      .map(line => {
        const [name, quantity] = line.split(',').map(s => s.trim());
        return { name, quantity };
      });

    const steps = formData.steps.split('\n').filter(step => step.trim());
    const tags = formData.tags.split(',').map(tag => tag.trim().toLowerCase());
    const prepTime = parseInt(formData.prepTime);
    const cookTime = parseInt(formData.cookTime);

    const recipe: Recipe = {
      id: editingRecipe?.id || Date.now(),
      name: formData.name,
      ingredients,
      prepTime,
      cookTime,
      totalTime: prepTime + cookTime,
      difficulty: formData.difficulty,
      steps,
      videoUrl: formData.videoUrl,
      tags
    };

    if (editingRecipe) {
      onEditRecipe(recipe);
    } else {
      onAddRecipe(recipe);
    }

    resetForm();
  };

  const resetForm = () => {
    setFormData({
      name: '',
      ingredients: '',
      prepTime: '',
      cookTime: '',
      difficulty: 'easy',
      steps: '',
      videoUrl: '',
      tags: ''
    });
    setShowForm(false);
    setEditingRecipe(null);
  };

  const handleEdit = (recipe: Recipe) => {
    setEditingRecipe(recipe);
  };

  const handleDelete = (id: number) => {
    if (window.confirm('Are you sure you want to delete this recipe?')) {
      onDeleteRecipe(id);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <button
            onClick={onLogout}
            className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl font-semibold transition-colors"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>

        <div className="mb-6">
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold transition-colors"
          >
            {showForm ? <X size={20} /> : <Plus size={20} />}
            {showForm ? 'Cancel' : 'Add New Recipe'}
          </button>
        </div>

        {showForm && (
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              {editingRecipe ? 'Edit Recipe' : 'Add New Recipe'}
            </h2>
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Recipe Name *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Difficulty *
                  </label>
                  <select
                    value={formData.difficulty}
                    onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500"
                  >
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Prep Time (minutes) *
                  </label>
                  <input
                    type="number"
                    value={formData.prepTime}
                    onChange={(e) => setFormData({ ...formData, prepTime: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Cook Time (minutes) *
                  </label>
                  <input
                    type="number"
                    value={formData.cookTime}
                    onChange={(e) => setFormData({ ...formData, cookTime: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    YouTube Video URL *
                  </label>
                  <input
                    type="url"
                    value={formData.videoUrl}
                    onChange={(e) => setFormData({ ...formData, videoUrl: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500"
                    placeholder="https://www.youtube.com/watch?v=..."
                    required
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Tags (comma separated) *
                  </label>
                  <input
                    type="text"
                    value={formData.tags}
                    onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500"
                    placeholder="italian, pasta, vegetarian"
                    required
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Ingredients (one per line: name,quantity) *
                  </label>
                  <textarea
                    value={formData.ingredients}
                    onChange={(e) => setFormData({ ...formData, ingredients: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 h-32"
                    placeholder="pasta,200g&#10;tomato,3&#10;garlic,2 cloves"
                    required
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Steps (one per line) *
                  </label>
                  <textarea
                    value={formData.steps}
                    onChange={(e) => setFormData({ ...formData, steps: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 h-40"
                    placeholder="Boil water&#10;Add pasta&#10;Cook for 10 minutes"
                    required
                  />
                </div>
              </div>

              <div className="flex gap-4 mt-6">
                <button
                  type="submit"
                  className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold transition-colors"
                >
                  {editingRecipe ? 'Update Recipe' : 'Add Recipe'}
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-xl font-semibold transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">All Recipes ({recipes.length})</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Name</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Difficulty</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Time</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Tags</th>
                    <th className="text-right py-3 px-4 font-semibold text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {recipes.map((recipe) => (
                    <tr key={recipe.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 font-medium text-gray-900">{recipe.name}</td>
                      <td className="py-3 px-4 capitalize">{recipe.difficulty}</td>
                      <td className="py-3 px-4">{recipe.totalTime} min</td>
                      <td className="py-3 px-4">
                        <div className="flex flex-wrap gap-1">
                          {recipe.tags.slice(0, 2).map((tag, i) => (
                            <span key={i} className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex gap-2 justify-end">
                          <button
                            onClick={() => handleEdit(recipe)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          >
                            <Edit size={18} />
                          </button>
                          <button
                            onClick={() => handleDelete(recipe.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
