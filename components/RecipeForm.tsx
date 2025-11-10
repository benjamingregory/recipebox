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
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!name.trim()) {
      newErrors.name = 'Recipe name is required';
    }

    if (!ingredients.trim()) {
      newErrors.ingredients = 'At least one ingredient is required';
    }

    if (!instructions.trim()) {
      newErrors.instructions = 'Instructions are required';
    }

    const prepTimeNum = parseInt(prepTime);
    if (!prepTime || isNaN(prepTimeNum) || prepTimeNum < 0) {
      newErrors.prepTime = 'Valid prep time is required';
    }

    const cookTimeNum = parseInt(cookTime);
    if (!cookTime || isNaN(cookTimeNum) || cookTimeNum < 0) {
      newErrors.cookTime = 'Valid cook time is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    onSubmit({
      name,
      ingredients: ingredients.split('\n').filter(i => i.trim()),
      instructions: instructions.split('\n').filter(i => i.trim()),
      prepTime: parseInt(prepTime),
      cookTime: parseInt(cookTime),
      category
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block mb-2 font-semibold">Recipe Name *</label>
        <input
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
          className={`w-full border p-2 rounded ${errors.name ? 'border-red-500' : ''}`}
        />
        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
      </div>
      <div>
        <label className="block mb-2 font-semibold">Ingredients (one per line) *</label>
        <textarea
          value={ingredients}
          onChange={e => setIngredients(e.target.value)}
          className={`w-full border p-2 rounded ${errors.ingredients ? 'border-red-500' : ''}`}
          rows={5}
        />
        {errors.ingredients && <p className="text-red-500 text-sm mt-1">{errors.ingredients}</p>}
      </div>
      <div>
        <label className="block mb-2 font-semibold">Instructions (one per line) *</label>
        <textarea
          value={instructions}
          onChange={e => setInstructions(e.target.value)}
          className={`w-full border p-2 rounded ${errors.instructions ? 'border-red-500' : ''}`}
          rows={5}
        />
        {errors.instructions && <p className="text-red-500 text-sm mt-1">{errors.instructions}</p>}
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block mb-2 font-semibold">Prep Time (min) *</label>
          <input
            type="number"
            value={prepTime}
            onChange={e => setPrepTime(e.target.value)}
            className={`w-full border p-2 rounded ${errors.prepTime ? 'border-red-500' : ''}`}
          />
          {errors.prepTime && <p className="text-red-500 text-sm mt-1">{errors.prepTime}</p>}
        </div>
        <div>
          <label className="block mb-2 font-semibold">Cook Time (min) *</label>
          <input
            type="number"
            value={cookTime}
            onChange={e => setCookTime(e.target.value)}
            className={`w-full border p-2 rounded ${errors.cookTime ? 'border-red-500' : ''}`}
          />
          {errors.cookTime && <p className="text-red-500 text-sm mt-1">{errors.cookTime}</p>}
        </div>
      </div>
      <div>
        <label className="block mb-2 font-semibold">Category *</label>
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
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
        Add Recipe
      </button>
    </form>
  );
}