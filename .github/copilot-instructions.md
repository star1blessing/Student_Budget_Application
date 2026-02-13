# Budget Tracker AI Coding Instructions

## Architecture Overview
This is a vanilla JavaScript web application with no frameworks or build tools. The app consists of three main files:
- `index.html`: Semantic HTML structure with sections for budget input, expense forms, summaries, and tables
- `script.js`: Core logic handling data management, localStorage persistence, and DOM manipulation
- `styles.css`: Responsive styling using CSS variables and modern design patterns

## Key Patterns & Conventions

### Data Management
- **Expenses Array**: All expense data stored in a global `expenses` array of objects with `{id, name, category, amount}` structure
- **localStorage Persistence**: Automatic save/load using `JSON.stringify/parse` for expenses and budget data
- **Unique IDs**: Use `Date.now()` for simple timestamp-based IDs (sufficient for single-user app)

### UI Update Pattern
- **Centralized Updates**: All UI changes flow through `updateUI()` function that calls:
  - `updateSummary()`: Calculates totals and updates budget status
  - `updateCategoryBreakdown()`: Refreshes category cards with percentages
  - `updateExpensesTable()`: Rebuilds table rows dynamically
- **Reactive Updates**: Call `updateUI()` after any data changes (add/edit/delete expenses, set budget)

### Form Handling
- **Validation**: Check for required fields and positive amounts before processing
- **Reset Forms**: Use `form.reset()` after successful submission
- **Modal Editing**: Reuse form elements in modal with separate event handlers

### Category System
- **CATEGORIES Array**: Define all categories in one place (line 13 in `script.js`) for easy expansion
- **Dual Select Elements**: Update both main form and edit modal selects when adding categories
- **Category Calculations**: Use object mapping for totals, initialize all categories to 0

### Styling Conventions
- **CSS Variables**: Color palette defined in `:root` for easy theming
- **Responsive Grid**: Use CSS Grid with `repeat(auto-fit, minmax())` for adaptive layouts
- **State Classes**: `.hidden` for show/hide, `.highest` for highlighting max category

## Development Workflow
- **No Build Required**: Edit files directly, refresh browser to test
- **Browser Testing**: Open `index.html` in Chrome/Edge for best experience
- **Data Persistence**: Changes survive page refresh via localStorage
- **Debugging**: Use browser dev tools; data visible in Application > Local Storage

## Common Tasks

### Adding New Categories
1. Add to `CATEGORIES` array in `script.js`
2. Add `<option>` to both select elements in `index.html` (main form ~line 42, edit modal ~line 116)

### Modifying Calculations
- Total spent: `expenses.reduce((total, expense) => total + expense.amount, 0)`
- Category totals: Initialize object with all categories, then accumulate
- Highest category: Iterate object entries to find max

### Styling Changes
- Colors: Edit CSS variables in `:root` (lines 10-18 in `styles.css`)
- Layout: Modify grid templates for responsive behavior
- Animations: Use CSS transitions for hover effects

## Code Quality Notes
- **Detailed Comments**: All functions and sections have explanatory comments
- **Modular Functions**: Separate concerns (calculations, UI updates, storage)
- **Error Handling**: Basic validation with user alerts
- **Accessibility**: Semantic HTML with proper labels and form structure

## Expansion Points
- Export functionality: Add CSV generation from expenses array
- Date tracking: Extend expense objects with timestamp fields
- Charts: Integrate library for visual spending analysis
- Multi-user: Replace localStorage with server API calls