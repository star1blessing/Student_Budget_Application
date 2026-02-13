# Student Budget Tracker

A simple web app I built to help students track monthly spending, understand where their money is going, and stay accountable to a set budget.
As a student, budgeting is not just about tracking expenses. It is about recognizing patterns and building discipline.

This project focuses on clean structure, clear logic, and practical functionality.

Live Demo: https://star1blessing.github.io/Student_Budget_Application/

---

## Project Overview

The Student Budget Tracker allows users to:

- Set a monthly budget
- Add and categorize expenses
- See total spending in real time
- Track remaining balance
- Identify their highest spending category
- Edit or delete entries
- Persist data using localStorage

The goal was to build something practical and intuitive while keeping the code organized and easy to expand.

---

## Core Features

### Budget Management
- Set and update a monthly budget limit
- Visual warning when spending exceeds the limit
- Real time calculation of remaining balance

### Expense Tracking

Users can add expenses across five categories:
- Food
- Transport
- Subscriptions
- School Costs
- Miscellaneous

Each expense entry includes:
- Description
- Category
- Dollar amount

Full edit and delete functionality is supported.

### Real Time Summary
- Total amount spent
- Remaining budget
- Highest spending category
- Clean table view of all entries

All calculations update automatically when changes are made.

---

## Technical Details

Project structure:


├── index.html
├── styles.css
├── script.js
└── README.md

### Frontend Structure
- Semantic HTML
- Responsive CSS layout
- Modular JavaScript logic

### Data Handling
- localStorage stores:
  - Budget amount
  - Expense entries
- Data persists across page refresh
- No backend or database required

### Code Quality
- Organized functions
- Clear naming conventions
- Inline comments explaining logic
- Form validation to prevent invalid entries

The structure makes it easy to extend without rewriting the application.

---

## How to Use

1. Open `index.html` in any modern browser.
2. Set your monthly budget.
3. Add expenses using the form.
4. Monitor total spending and remaining balance.
5. Edit or delete entries as needed.

All updates reflect immediately.

---

## Customization

### Adding Categories

Update the `CATEGORIES` array in `script.js`:

```javascript
const CATEGORIES = ['Food', 'Transport', 'Subscriptions', 'School Costs', 'Miscellaneous', 'Entertainment'];'
```
#### Styling Changes
All styles are centralized in styles.css, making it easy to modify:
- Colors
- Layout spacing
- Responsive behavior

 ##### Future Improvement Ideas
- Export data to CSV
- Import expenses from file
- Date tracking for expenses
- Weekly/Monthly view ( Multiple budget periods)
- Charts  
   - Spending visualizer
- Expense search/filter


