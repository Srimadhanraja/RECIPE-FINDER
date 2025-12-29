import { useState } from 'react';
import { Shield, LogIn } from 'lucide-react';
import HomePage from './pages/HomePage';
import SearchResultsPage from './pages/SearchResultsPage';
import RecipeDetailPage from './pages/RecipeDetailPage';
import AdminLoginPage from './pages/AdminLoginPage';
import LoginPage from './pages/LoginPage';
import SignUpPage from './pages/SignUpPage';
import AdminDashboard from './pages/AdminDashboard';
import { useRecipes } from './hooks/useRecipes';
import { searchRecipesByName, searchRecipesByIngredients } from './utils/recipeUtils';

type Page = 'home' | 'search' | 'detail' | 'login' | 'signup' | 'adminLogin' | 'adminDashboard';

interface MatchResult {
  recipe: any;
  matchPercentage?: number;
  missingIngredients?: string[];
}

function App() {
  const { recipes, addRecipe, editRecipe, deleteRecipe } = useRecipes();
  const [currentPage, setCurrentPage] = useState<Page>('login');
  const [searchResults, setSearchResults] = useState<MatchResult[]>([]);
  const [searchType, setSearchType] = useState<'name' | 'ingredients'>('name');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRecipeId, setSelectedRecipeId] = useState<number | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);

  const handleSearchByName = (query: string) => {
    const results = searchRecipesByName(recipes, query);
    setSearchResults(results.map(recipe => ({ recipe })));
    setSearchType('name');
    setSearchQuery(query);
    setCurrentPage('search');
  };

  const handleSearchByIngredients = (ingredients: string[]) => {
    const results = searchRecipesByIngredients(recipes, ingredients);
    setSearchResults(results);
    setSearchType('ingredients');
    setSearchQuery(`${ingredients.length} ingredients`);
    setCurrentPage('search');
  };

  const handleRecipeClick = (id: number) => {
    setSelectedRecipeId(id);
    setCurrentPage('detail');
  };

  const handleBack = () => {
    setCurrentPage('home');
    setSearchResults([]);
    setSelectedRecipeId(null);
  };

  const handleBackToResults = () => {
    setCurrentPage('search');
    setSelectedRecipeId(null);
  };

  const handleAdminLogin = () => {
    setIsAdmin(true);
    setCurrentPage('adminDashboard');
  };

  const handleUserLogin = (email: string) => {
    // Demo: treat any valid email + 6+ char password as logged in
    console.log('User logged in:', email);
    setCurrentPage('home');
  };

  const handleAdminLogout = () => {
    setIsAdmin(false);
    setCurrentPage('home');
  };

  const selectedRecipe = selectedRecipeId ? recipes.find(r => r.id === selectedRecipeId) : null;

  return (
    <div className="min-h-screen">
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={handleBack}
              className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent hover:opacity-80 transition-opacity"
            >
              Recipe Finder
            </button>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage('login')}
                className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <LogIn size={20} />
                <span className="font-medium">Login</span>
              </button>
              <button
                onClick={() => setCurrentPage('signup')}
                className="flex items-center gap-2 px-4 py-2 text-blue-600 hover:text-blue-800 transition-colors"
              >
                <span className="font-medium">Sign Up</span>
              </button>
              <button
                onClick={() => setCurrentPage('adminLogin')}
                className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <Shield size={20} />
                <span className="font-medium">Admin</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {currentPage === 'home' && (
        <HomePage
          onRecipeClick={handleRecipeClick}
          onSearchByName={handleSearchByName}
          onSearchByIngredients={handleSearchByIngredients}
        />
      )}

      {currentPage === 'search' && (
        <SearchResultsPage
          results={searchResults}
          searchType={searchType}
          searchQuery={searchQuery}
          onRecipeClick={handleRecipeClick}
          onBack={handleBack}
        />
      )}

      {currentPage === 'detail' && selectedRecipe && (
        <RecipeDetailPage
          recipe={selectedRecipe}
          onBack={searchResults.length > 0 ? handleBackToResults : handleBack}
        />
      )}

      {currentPage === 'login' && (
        <LoginPage onLogin={handleUserLogin} onBack={handleBack} />
      )}

      {currentPage === 'adminLogin' && (
        <AdminLoginPage
          onLogin={handleAdminLogin}
          onBack={handleBack}
        />
      )}

      {currentPage === 'signup' && (
        <SignUpPage onSignedUp={handleUserLogin} onBack={() => setCurrentPage('login')} />
      )}

      {currentPage === 'adminDashboard' && isAdmin && (
        <AdminDashboard
          recipes={recipes}
          onAddRecipe={addRecipe}
          onEditRecipe={editRecipe}
          onDeleteRecipe={deleteRecipe}
          onLogout={handleAdminLogout}
        />
      )}
    </div>
  );
}

export default App;
