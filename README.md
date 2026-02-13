# Student Budget Tracker

A simple, clean, and responsive web application to help students track their monthly expenses and stay within budget.

## Features

### ✅ Core Functionality
- **Monthly Budget Setting**: Set and edit your monthly budget limit
- **Expense Tracking**: Add expenses across 5 categories:
  - Food
  - Transport
  - Subscriptions
  - School Costs
  - Miscellaneous
- **Real-time Summary**: View total spending, remaining budget, and highest expense category
- **Budget Warning**: Visual alert when expenses exceed budget limit
- **Edit & Delete**: Full CRUD operations on expense entries
- **Persistent Storage**: All data saved in localStorage (survives page refresh)

### 🎨 UI Features
- Modern, gradient-based design with purple/blue theme
- Responsive layout (works on desktop, tablet, and mobile)
- Interactive cards and hover effects
- Color-coded indicators for budget status
- Modal dialog for editing expenses
- Visual highlighting of the highest spending category
- Clean table view of all expenses

### 🔧 Technical Features
- **Organized Code**: Separate HTML, CSS, and JavaScript files
- **Commented Code**: Detailed comments explaining all logic
- **localStorage Integration**: Automatic save/load of all data
- **Form Validation**: Ensures valid data entry
- **Accessible**: Semantic HTML and proper form labels
- **Expandable**: Easy to add more expense categories

## File Structure

```
budget-tracker/
│
├── index.html      # Main HTML structure
├── styles.css      # All styling and responsive design
├── script.js       # JavaScript logic and functionality
└── README.md       # This file
```

## How to Use

1. **Open the App**: Simply open `index.html` in any modern web browser
2. **Set Your Budget**: Enter your monthly budget limit and click "Set Budget"
3. **Add Expenses**: Fill in the expense form with:
   - Description (e.g., "Lunch at cafeteria")
   - Category (select from dropdown)
   - Amount in dollars
4. **Track Spending**: View your summary, category breakdown, and expense list
5. **Manage Entries**: Use Edit or Delete buttons to modify expenses
6. **Stay Informed**: Watch for warnings if you exceed your budget

## Data Storage

All data is stored locally in your browser using localStorage:
- Expenses persist across browser sessions
- Budget limit is remembered
- No server or database required
- Data is private to your browser

## Adding More Categories

To add new expense categories:

1. Open `script.js`
2. Find the `CATEGORIES` array (line 13)
3. Add your new category name to the array:
   ```javascript
   const CATEGORIES = ['Food', 'Transport', 'Subscriptions', 'School Costs', 'Miscellaneous', 'Entertainment', 'Healthcare'];
   ```
4. Open `index.html`
5. Add the new category to both select elements:
   - Main form select (around line 42)
   - Edit modal select (around line 116)

## Browser Compatibility

Works on all modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

## Customization

### Colors
Edit CSS variables in `styles.css` (lines 10-18):
```css
:root {
    --primary-color: #4a90e2;
    --danger-color: #dc3545;
    /* ... etc */
}
```

### Styling
All styles are in `styles.css` with clear section comments

### Functionality
All JavaScript logic is in `script.js` with detailed comments

## Future Enhancements (Ideas)

- Export data to CSV
- Import expenses from file
- Date tracking for expenses
- Weekly/Monthly view toggle
- Charts and graphs
- Multiple budget periods
- Expense search/filter
- Dark mode theme

## License

Free to use and modify for personal or educational purposes.

---

**Created as a student budget tracking tool** 💰📚
