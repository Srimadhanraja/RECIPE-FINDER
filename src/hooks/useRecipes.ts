import { useState, useEffect } from 'react';
import { recipes as defaultRecipes } from '../data/recipes';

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

const STORAGE_KEY = 'recipe_finder_recipes';

export function useRecipes() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsedRecipes = JSON.parse(stored);
        setRecipes(parsedRecipes);
      } catch (error) {
        console.error('Error loading recipes from localStorage:', error);
        setRecipes(defaultRecipes);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultRecipes));
      }
    } else {
      setRecipes(defaultRecipes);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultRecipes));
    }
  }, []);

  const addRecipe = (recipe: Recipe) => {
    const updatedRecipes = [...recipes, recipe];
    setRecipes(updatedRecipes);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedRecipes));
  };

  const editRecipe = (updatedRecipe: Recipe) => {
    const updatedRecipes = recipes.map(recipe =>
      recipe.id === updatedRecipe.id ? updatedRecipe : recipe
    );
    setRecipes(updatedRecipes);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedRecipes));
  };

  const deleteRecipe = (id: number) => {
    const updatedRecipes = recipes.filter(recipe => recipe.id !== id);
    setRecipes(updatedRecipes);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedRecipes));
  };

  return {
    recipes,
    addRecipe,
    editRecipe,
    deleteRecipe
  };
}
