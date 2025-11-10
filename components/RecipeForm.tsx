'use client';

import { useState } from 'react';
import { RecipeCategory } from '@/lib/recipes';

interface RecipeFormProps {
  onSubmit: (recipe: any) => void;
}

export default function RecipeForm({ onSubmit }: RecipeFormProps) {
  const [name, setName] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [instructions, setInstructions] = useState('');
  const [prepTime, setPrepTime] = useState('');
  const [cookTime, setCookTime] = useState('');
  const [category, setCategory] = useState<RecipeCategory>('dinner');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      name,
      ingredients: ingredients.split('\n'),
      instructions: instructions.split('\n'),
      prepTime: parseInt(prepTime),
      cookTime: parseInt(cookTime),
      category
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block mb-2">Recipe Name</label>
        <input
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
          className="w-full border p-2 rounded"
        />
      </div>
      <div>
        <label className="block mb-2">Ingredients (one per line)</label>
        <textarea
          value={ingredients}
          onChange={e => setIngredients(e.target.value)}
          className="w-full border p-2 rounded"
          rows={5}
        />
      </div>
      <div>
        <label className="block mb-2">Instructions (one per line)</label>
        <textarea
          value={instructions}
          onChange={e => setInstructions(e.target.value)}
          className="w-full border p-2 rounded"
          rows={5}
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block mb-2">Prep Time (min)</label>
          <input
            type="text"
            value={prepTime}
            onChange={e => setPrepTime(e.target.value)}
            className="w-full border p-2 rounded"
          />
        </div>
        <div>
          <label className="block mb-2">Cook Time (min)</label>
          <input
            type="text"
            value={cookTime}
            onChange={e => setCookTime(e.target.value)}
            className="w-full border p-2 rounded"
          />
        </div>
      </div>
      <div>
        <label className="block mb-2">Category</label>
        <select
          value={category}
          onChange={e => setCategory(e.target.value as RecipeCategory)}
          className="w-full border p-2 rounded"
        >
          <option value="breakfast">Breakfast</option>
          <option value="lunch">Lunch</option>
          <option value="dinner">Dinner</option>
          <option value="dessert">Dessert</option>
          <option value="snack">Snack</option>
        </select>
      </div>
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        Add Recipe
      </button>
    </form>
  );
}