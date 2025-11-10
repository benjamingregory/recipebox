'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { Recipe, RecipeCategory } from '@/lib/recipes';
import CategoryFilter from '@/components/CategoryFilter';
import SearchBar from '@/components/SearchBar';
import { formatTime } from '@/lib/utils';

const RECIPES_PER_PAGE = 12;

export default function RecipesPage() {
  const [allRecipes, setAllRecipes] = useState<Recipe[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<RecipeCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    fetch('/api/recipes')
      .then(res => res.json())
      .then(data => {
        setAllRecipes(data);
        setIsLoading(false);
      });
  }, []);

  const filteredRecipes = useMemo(() => {
    let filtered = allRecipes;

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(r => r.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      filtered = filtered.filter(r =>
        r.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  }, [allRecipes, selectedCategory, searchQuery]);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, searchQuery]);

  const displayedRecipes = useMemo(() => {
    const start = (currentPage - 1) * RECIPES_PER_PAGE;
    const end = start + RECIPES_PER_PAGE;
    return filteredRecipes.slice(start, end);
  }, [currentPage, filteredRecipes]);

  const totalPages = Math.ceil(filteredRecipes.length / RECIPES_PER_PAGE);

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
        <>
          <div className="grid gap-4">
            {displayedRecipes.length === 0 ? (
              <p className="text-gray-500">No recipes found</p>
            ) : (
              displayedRecipes.map(recipe => (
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
          {totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-8">
              <button
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 border rounded disabled:opacity-50 hover:bg-gray-100"
              >
                Previous
              </button>
              <span className="px-4 py-2">
                Page {currentPage} of {totalPages}
              </span>
              <button
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="px-4 py-2 border rounded disabled:opacity-50 hover:bg-gray-100"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}