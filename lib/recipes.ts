export interface Recipe {
  id: string;
  name: string;
  ingredients: string[];
  instructions: string[];
  prepTime: number;
  cookTime: number;
}

let recipes: Recipe[] = [
  {
    id: '1',
    name: 'Spaghetti Carbonara',
    ingredients: ['pasta', 'eggs', 'bacon', 'parmesan'],
    instructions: ['Cook pasta', 'Fry bacon', 'Mix eggs and cheese', 'Combine'],
    prepTime: 10,
    cookTime: 20
  },
  {
    id: '2',
    name: 'Caesar Salad',
    ingredients: ['romaine', 'croutons', 'parmesan', 'caesar dressing'],
    instructions: ['Chop lettuce', 'Add toppings', 'Toss with dressing'],
    prepTime: 15,
    cookTime: 0
  }
];

export function getRecipes(): Recipe[] {
  return recipes;
}

export function getRecipe(id: string): Recipe | undefined {
  return recipes.find(r => r.id === id);
}

export function addRecipe(recipe: Omit<Recipe, 'id'>): Recipe {
  const newRecipe: Recipe = {
    ...recipe,
    id: Date.now().toString()
  };
  recipes.push(newRecipe);
  return newRecipe;
}

export function updateRecipe(id: string, updates: Partial<Omit<Recipe, 'id'>>): Recipe | null {
  const index = recipes.findIndex(r => r.id === id);
  if (index === -1) return null;
  recipes[index] = { ...recipes[index], ...updates };
  return recipes[index];
}

export function deleteRecipe(id: string): boolean {
  const index = recipes.findIndex(r => r.id === id);
  if (index === -1) return false;
  recipes.splice(index, 1);
  return true;
}