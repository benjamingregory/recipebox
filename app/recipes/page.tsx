'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Recipe, RecipeCategory } from '@/lib/recipes';
import CategoryFilter from '@/components/CategoryFilter';
import SearchBar from '@/components/SearchBar';
import { formatTime } from '@/lib/utils';

export default function RecipesPage() {
  const [allRecipes, setAllRecipes] = useState<Recipe[]>([]);
  const [filteredRecipes, setFilteredRecipes] = useState<Recipe[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<RecipeCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch('/api/recipes')
      .then(res => res.json())
      .then(data => {
        setAllRecipes(data);
        setFilteredRecipes(data);
        setIsLoading(false);
      });
  }, []);

  useEffect(() => {
    if (!isLoading) {
      let filtered = allRecipes;

      if (selectedCategory !== 'all') {
        filtered = filtered.filter(r => r.category === selectedCategory);
      }

      if (searchQuery.trim()) {
        filtered = filtered.filter(r =>
          r.name.toLowerCase().includes(searchQuery.toLowerCase())
        );
      }

      setFilteredRecipes(filtered);
    }
  }, [selectedCategory, searchQuery, allRecipes, isLoading]);

  return (
    <div className="container mx-auto p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">My Recipes</h1>
        <Link href="/recipes/new" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
          Add Recipe
        </Link>
      </div>
      <SearchBar value={searchQuery} onChange={setSearchQuery} placeholder="Search recipes..." />
      <CategoryFilter selected={selectedCategory} onChange={setSelectedCategory} />
      {isLoading ? (
        <p className="text-gray-500">Loading...</p>
      ) : (
        <div className="grid gap-4">
          {filteredRecipes.length === 0 ? (
            <p className="text-gray-500">No recipes found</p>
          ) : (
            filteredRecipes.map(recipe => (
              <Link key={recipe.id} href={`/recipes/${recipe.id}`}>
                <div className="border p-4 rounded hover:bg-gray-50 transition-colors">
                  <h2 className="text-xl font-semibold">{recipe.name}</h2>
                  <p className="text-gray-600">Prep: {formatTime(recipe.prepTime)} | Cook: {formatTime(recipe.cookTime)}</p>
                  <span className="text-sm bg-blue-100 px-2 py-1 rounded capitalize">{recipe.category}</span>
                </div>
              </Link>
            ))
          )}
        </div>
      )}
    </div>
  );
}