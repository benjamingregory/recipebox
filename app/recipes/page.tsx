'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { Recipe, RecipeCategory, DietaryTag } from '@/lib/recipes';
import CategoryFilter from '@/components/CategoryFilter';
import SearchBar from '@/components/SearchBar';
import DietaryFilter from '@/components/DietaryFilter';
import { formatTime } from '@/lib/utils';

const RECIPES_PER_PAGE = 12;

export default function RecipesPage() {
  const [allRecipes, setAllRecipes] = useState<Recipe[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<RecipeCategory | 'all'>('all');
  const [selectedDietaryTags, setSelectedDietaryTags] = useState<DietaryTag[]>([]);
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

    if (selectedDietaryTags.length > 0) {
      filtered = filtered.filter(r =>
        selectedDietaryTags.every(tag => r.dietaryTags?.includes(tag))
      );
    }

    if (searchQuery.trim()) {
      filtered = filtered.filter(r =>
        r.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  }, [allRecipes, selectedCategory, selectedDietaryTags, searchQuery]);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, selectedDietaryTags, searchQuery]);

  const displayedRecipes = useMemo(() => {
    const start = (currentPage - 1) * RECIPES_PER_PAGE;
    const end = start + RECIPES_PER_PAGE;
    return filteredRecipes.slice(start, end);
  }, [currentPage, filteredRecipes]);

  const totalPages = Math.ceil(filteredRecipes.length / RECIPES_PER_PAGE);

  return (
    <div className="container mx-auto px-4 py-6 sm:p-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold">My Recipes</h1>
        <Link href="/recipes/new" className="w-full sm:w-auto text-center bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
          Add Recipe
        </Link>
      </div>
      <SearchBar value={searchQuery} onChange={setSearchQuery} placeholder="Search recipes..." />
      <CategoryFilter selected={selectedCategory} onChange={setSelectedCategory} />
      <DietaryFilter selected={selectedDietaryTags} onChange={setSelectedDietaryTags} />
      {isLoading ? (
        <p className="text-gray-500">Loading...</p>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {displayedRecipes.length === 0 ? (
              <p className="text-gray-500 col-span-full">No recipes found</p>
            ) : (
              displayedRecipes.map(recipe => (
                <Link key={recipe.id} href={`/recipes/${recipe.id}`}>
                  <div className="border p-4 rounded hover:bg-gray-50 transition-colors h-full">
                    <h2 className="text-lg sm:text-xl font-semibold mb-2">{recipe.name}</h2>
                    <p className="text-sm sm:text-base text-gray-600 mb-2">
                      Prep: {formatTime(recipe.prepTime)} | Cook: {formatTime(recipe.cookTime)}
                    </p>
                    <div className="flex flex-wrap gap-1 mb-2">
                      <span className="text-xs sm:text-sm bg-blue-100 px-2 py-1 rounded capitalize inline-block">
                        {recipe.category}
                      </span>
                      {recipe.dietaryTags?.map(tag => (
                        <span key={tag} className="text-xs bg-green-100 px-2 py-1 rounded capitalize">
                          {tag}
                        </span>
                      ))}
                    </div>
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
                className="px-3 sm:px-4 py-2 border rounded disabled:opacity-50 hover:bg-gray-100 text-sm sm:text-base"
              >
                Previous
              </button>
              <span className="px-3 sm:px-4 py-2 text-sm sm:text-base">
                {currentPage} / {totalPages}
              </span>
              <button
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="px-3 sm:px-4 py-2 border rounded disabled:opacity-50 hover:bg-gray-100 text-sm sm:text-base"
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