# RecipeBox

A personal recipe collection app built with Next.js 15.

## Features

- ✅ Recipe CRUD operations
- ✅ Category filtering (breakfast, lunch, dinner, dessert, snack)
- ✅ Search functionality
- ✅ Dietary restriction filters
- ✅ Recipe images
- ✅ Pagination
- ✅ Mobile responsive design
- ✅ Keyboard shortcuts
- ✅ Performance optimizations (caching, code splitting)
- 🚧 Meal planning (WIP)

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS
- **Data**: In-memory storage (no external dependencies)

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Keyboard Shortcuts

- `/` - Focus search bar
- `n` - Create new recipe
- `Esc` - Clear search

## Architecture

```
app/
  recipes/          - Recipe list and CRUD pages
  meal-plan/        - Meal planning feature (WIP)
  api/              - API routes
components/         - Reusable UI components
lib/
  recipes.ts        - Recipe data and operations
  utils.ts          - Helper functions
  cache.ts          - Simple caching layer
```

## Future Enhancements

- Complete meal planning feature
- Shopping list generation
- Recipe sharing
- Export/import recipes
- Recipe ratings and reviews
- Cooking timer
- Unit conversions

## Development Timeline

This project was built over 4 sprints:
1. **Sprint 1**: Foundation - Basic Next.js setup and CRUD
2. **Sprint 2**: Core Features - Categories, search, validation
3. **Sprint 3**: Polish & Scale - Detail pages, pagination, mobile
4. **Sprint 4**: Advanced - Performance, dietary filters, shortcuts

## License

MIT