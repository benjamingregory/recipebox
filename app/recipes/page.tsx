'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Recipe } from '@/lib/recipes';

export default function RecipesPage() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);

  useEffect(() => {
    fetch('/api/recipes')
      .then(res => res.json())
      .then(data => setRecipes(data));
  }, []);

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-3xl font-bold mb-8">My Recipes</h1>
      <div className="grid gap-4">
        {recipes.map(recipe => (
          <Link key={recipe.id} href={`/recipes/${recipe.id}`}>
            <div className="border p-4 rounded hover:bg-gray-50">
              <h2 className="text-xl font-semibold">{recipe.name}</h2>
              <p className="text-gray-600">Prep: {recipe.prepTime}m | Cook: {recipe.cookTime}m</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}