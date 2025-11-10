'use client';

import { useRouter } from 'next/navigation';
import RecipeForm from '@/components/RecipeForm';

export default function NewRecipePage() {
  const router = useRouter();

  const handleSubmit = async (recipe: any) => {
    const res = await fetch('/api/recipes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(recipe)
    });
    if (res.ok) {
      router.push('/recipes');
    }
  };

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-3xl font-bold mb-8">Add New Recipe</h1>
      <RecipeForm onSubmit={handleSubmit} />
    </div>
  );
}