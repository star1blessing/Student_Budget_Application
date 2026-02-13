// Budget Tracker App - Main JavaScript Logic

// ==================== Data Structure ====================
// Expenses array to store all expense entries
let expenses = [];
// Budget limit set by the user
let budgetLimit = 0;
// Current expense being edited (for modal)
let editingExpenseId = null;

// ==================== Categories Configuration ====================
// Define all expense categories - easy to expand by adding more here
const CATEGORIES = ['Food', 'Transport', 'Subscriptions', 'School Costs', 'Miscellaneous'];
// ==================== DOM Elements ====================
// Element references (queried on init to ensure DOM is ready)
let budgetLimitInput;
let setBudgetBtn;
let editBudgetBtn;
let budgetDisplay;
let budgetAmount;

let expenseForm;
let expenseName;
let expenseCategory;
let expenseAmount;

let totalSpent;
let remaining;
let highestCategory;
let highestAmount;
let budgetWarning;

let categoryBreakdown;
let expensesTableBody;
let noExpensesMessage;

let editModal;
let editExpenseForm;
let editExpenseName;
let editExpenseCategory;
let editExpenseAmount;
let cancelEditBtn;

// ==================== Initialization ====================
// Load data from localStorage when the page loads
function init() {
    // Cache DOM elements now that DOM is ready
    cacheDOMElements();

    loadFromLocalStorage();
    updateUI();
    attachEventListeners();
}
// Query DOM elements after DOMContentLoaded to avoid null references
function cacheDOMElements() {
    budgetLimitInput = document.getElementById('budgetLimit');
    setBudgetBtn = document.getElementById('setBudgetBtn');
    editBudgetBtn = document.getElementById('editBudgetBtn');
    budgetDisplay = document.getElementById('budgetDisplay');
    budgetAmount = document.getElementById('budgetAmount');

    expenseForm = document.getElementById('expenseForm');
    expenseName = document.getElementById('expenseName');
    expenseCategory = document.getElementById('expenseCategory');
    expenseAmount = document.getElementById('expenseAmount');

    totalSpent = document.getElementById('totalSpent');
    remaining = document.getElementById('remaining');
    highestCategory = document.getElementById('highestCategory');
    highestAmount = document.getElementById('highestAmount');
    budgetWarning = document.getElementById('budgetWarning');

    categoryBreakdown = document.getElementById('categoryBreakdown');
    expensesTableBody = document.getElementById('expensesTableBody');
    noExpensesMessage = document.getElementById('noExpensesMessage');

    editModal = document.getElementById('editModal');
    editExpenseForm = document.getElementById('editExpenseForm');
    editExpenseName = document.getElementById('editExpenseName');
    editExpenseCategory = document.getElementById('editExpenseCategory');
    editExpenseAmount = document.getElementById('editExpenseAmount');
    cancelEditBtn = document.getElementById('cancelEditBtn');
}

// ==================== Local Storage Functions ====================
// Load expenses and budget from localStorage
function loadFromLocalStorage() {
    const storedExpenses = localStorage.getItem('expenses');
    const storedBudget = localStorage.getItem('budgetLimit');
    
    if (storedExpenses) {
        expenses = JSON.parse(storedExpenses);
    }
    
    if (storedBudget) {
        budgetLimit = parseFloat(storedBudget);
        budgetLimitInput.value = budgetLimit;
        showBudgetDisplay();
    }
}

// Save expenses to localStorage
function saveExpensesToLocalStorage() {
    localStorage.setItem('expenses', JSON.stringify(expenses));
}

// Save budget to localStorage
function saveBudgetToLocalStorage() {
    localStorage.setItem('budgetLimit', budgetLimit.toString());
}

// ==================== Event Listeners ====================
function attachEventListeners() {
    // Budget setting
    setBudgetBtn.addEventListener('click', setBudget);
    editBudgetBtn.addEventListener('click', editBudget);
    
    // Expense form submission
    expenseForm.addEventListener('submit', addExpense);
    
    // Edit modal
    editExpenseForm.addEventListener('submit', saveEditedExpense);
    cancelEditBtn.addEventListener('click', closeEditModal);
    
    // Close modal when clicking outside
    editModal.addEventListener('click', (e) => {
        if (e.target === editModal) {
            closeEditModal();
        }
    });
}

// ==================== Budget Management ====================
// Set or update the budget limit
function setBudget() {
    const value = parseFloat(budgetLimitInput.value);
    
    if (isNaN(value) || value <= 0) {
        alert('Please enter a valid budget amount greater than 0');
        return;
    }
    
    budgetLimit = value;
    saveBudgetToLocalStorage();
    showBudgetDisplay();
    updateUI();
}

// Show the budget display and hide the input
function showBudgetDisplay() {
    budgetAmount.textContent = formatCurrency(budgetLimit);
    budgetLimitInput.parentElement.parentElement.classList.add('hidden');
    budgetDisplay.classList.remove('hidden');
}

// Edit the budget (show input again)
function editBudget() {
    budgetDisplay.classList.add('hidden');
    budgetLimitInput.parentElement.parentElement.classList.remove('hidden');
    budgetLimitInput.focus();
}

// ==================== Expense Management ====================
// Add a new expense
function addExpense(e) {
    e.preventDefault();
    
    const name = expenseName.value.trim();
    const category = expenseCategory.value;
    const amount = parseFloat(expenseAmount.value);
    
    // Validation
    if (!name || !category || isNaN(amount) || amount <= 0) {
        alert('Please fill in all fields with valid values');
        return;
    }
    
    // Create new expense object
    const expense = {
        id: Date.now(), // Simple unique ID using timestamp
        name: name,
        category: category,
        amount: amount
    };
    
    // Add to expenses array
    expenses.push(expense);
    
    // Save to localStorage
    saveExpensesToLocalStorage();
    
    // Reset form
    expenseForm.reset();
    
    // Update UI
    updateUI();
}

// Delete an expense
function deleteExpense(id) {
    if (confirm('Are you sure you want to delete this expense?')) {
        expenses = expenses.filter(expense => expense.id !== id);
        saveExpensesToLocalStorage();
        updateUI();
    }
}

// Open edit modal for an expense
function openEditModal(id) {
    const expense = expenses.find(exp => exp.id === id);
    
    if (!expense) return;
    
    editingExpenseId = id;
    editExpenseName.value = expense.name;
    editExpenseCategory.value = expense.category;
    editExpenseAmount.value = expense.amount;
    
    editModal.classList.remove('hidden');
}

// Save edited expense
function saveEditedExpense(e) {
    e.preventDefault();
    
    const name = editExpenseName.value.trim();
    const category = editExpenseCategory.value;
    const amount = parseFloat(editExpenseAmount.value);
    
    // Validation
    if (!name || !category || isNaN(amount) || amount <= 0) {
        alert('Please fill in all fields with valid values');
        return;
    }
    
    // Find and update the expense
    const expenseIndex = expenses.findIndex(exp => exp.id === editingExpenseId);
    
    if (expenseIndex !== -1) {
        expenses[expenseIndex] = {
            ...expenses[expenseIndex],
            name: name,
            category: category,
            amount: amount
        };
        
        saveExpensesToLocalStorage();
        closeEditModal();
        updateUI();
    }
}

// Close edit modal
function closeEditModal() {
    editModal.classList.add('hidden');
    editingExpenseId = null;
    editExpenseForm.reset();
}

// ==================== Calculations ====================
// Calculate total spending
function calculateTotalSpent() {
    return expenses.reduce((total, expense) => total + expense.amount, 0);
}

// Calculate spending by category
function calculateCategoryTotals() {
    const totals = {};
    
    // Initialize all categories with 0
    CATEGORIES.forEach(category => {
        totals[category] = 0;
    });
    
    // Sum up expenses by category
    expenses.forEach(expense => {
        if (totals.hasOwnProperty(expense.category)) {
            totals[expense.category] += expense.amount;
        }
    });
    
    return totals;
}

// Find the category with highest spending
function findHighestCategory(categoryTotals) {
    let highest = { category: 'None', amount: 0 };
    
    for (const [category, amount] of Object.entries(categoryTotals)) {
        if (amount > highest.amount) {
            highest = { category, amount };
        }
    }
    
    return highest;
}

// ==================== UI Update Functions ====================
// Main function to update all UI elements
function updateUI() {
    updateSummary();
    updateCategoryBreakdown();
    updateExpensesTable();
}

// Update the summary section (total, remaining, highest)
function updateSummary() {
    const total = calculateTotalSpent();
    const categoryTotals = calculateCategoryTotals();
    const highest = findHighestCategory(categoryTotals);
    
    // Update total spent
    totalSpent.textContent = formatCurrency(total);
    
    // Update remaining budget
    if (budgetLimit > 0) {
        const remainingAmount = budgetLimit - total;
        remaining.textContent = formatCurrency(remainingAmount);
        
        // Change color based on remaining amount
        if (remainingAmount < 0) {
            remaining.style.color = 'var(--danger-color)';
        } else if (remainingAmount < budgetLimit * 0.2) {
            remaining.style.color = 'var(--warning-color)';
        } else {
            remaining.style.color = 'var(--success-color)';
        }
        
        // Show/hide budget warning
        if (total > budgetLimit) {
            budgetWarning.classList.remove('hidden');
        } else {
            budgetWarning.classList.add('hidden');
        }
    } else {
        remaining.textContent = 'Set budget first';
        remaining.style.color = 'var(--text-light)';
        budgetWarning.classList.add('hidden');
    }
    
    // Update highest category
    if (highest.amount > 0) {
        highestCategory.textContent = highest.category;
        highestAmount.textContent = formatCurrency(highest.amount);
    } else {
        highestCategory.textContent = 'None';
        highestAmount.textContent = '$0.00';
    }
}

// Update the category breakdown section
function updateCategoryBreakdown() {
    const categoryTotals = calculateCategoryTotals();
    const total = calculateTotalSpent();
    const highest = findHighestCategory(categoryTotals);
    
    categoryBreakdown.innerHTML = '';
    
    // Create a card for each category
    CATEGORIES.forEach(category => {
        const amount = categoryTotals[category];
        const percentage = total > 0 ? ((amount / total) * 100).toFixed(1) : 0;
        
        const card = document.createElement('div');
        card.className = 'category-card';
        
        // Highlight the highest category
        if (category === highest.category && amount > 0) {
            card.classList.add('highest');
        }
        
        card.innerHTML = `
            <h3>${category}</h3>
            <div class="amount">${formatCurrency(amount)}</div>
            <div class="percentage">${percentage}% of total</div>
        `;
        
        categoryBreakdown.appendChild(card);
    });
}

// Update the expenses table
function updateExpensesTable() {
    expensesTableBody.innerHTML = '';
    
    if (expenses.length === 0) {
        noExpensesMessage.classList.remove('hidden');
        return;
    }
    
    noExpensesMessage.classList.add('hidden');
    
    // Create a row for each expense
    expenses.forEach(expense => {
        const row = document.createElement('tr');

        const nameTd = document.createElement('td');
        nameTd.textContent = expense.name;

        const categoryTd = document.createElement('td');
        categoryTd.textContent = expense.category;

        const amountTd = document.createElement('td');
        amountTd.textContent = formatCurrency(expense.amount);

        const actionsTd = document.createElement('td');
        actionsTd.className = 'actions';

        const editBtn = document.createElement('button');
        editBtn.className = 'btn btn-edit';
        editBtn.textContent = 'Edit';
        editBtn.addEventListener('click', () => openEditModal(expense.id));

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'btn btn-delete';
        deleteBtn.textContent = 'Delete';
        deleteBtn.addEventListener('click', () => deleteExpense(expense.id));

        actionsTd.appendChild(editBtn);
        actionsTd.appendChild(deleteBtn);

        row.appendChild(nameTd);
        row.appendChild(categoryTd);
        row.appendChild(amountTd);
        row.appendChild(actionsTd);

        expensesTableBody.appendChild(row);
    });
}

// ==================== Utility Functions ====================
// Format number as currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

// ==================== Start the App ====================
// Initialize the app when DOM is fully loaded
document.addEventListener('DOMContentLoaded', init);