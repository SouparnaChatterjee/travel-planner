import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  DollarSign, 
  TrendingUp, 
  TrendingDown,
  Edit3, 
  Trash2, 
  Save, 
  X,
  Plane,
  Hotel,
  Car,
  Utensils,
  ShoppingBag,
  Camera,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';
import './BudgetTracker.css';

const BudgetTracker = ({ currentUser }) => {
  const [trips, setTrips] = useState([]);
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [budget, setBudget] = useState(0);
  const [isAddingExpense, setIsAddingExpense] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);
  const [newExpense, setNewExpense] = useState({
    title: '',
    amount: '',
    category: 'food',
    date: new Date().toISOString().split('T')[0],
    notes: ''
  });

  const expenseCategories = [
    { value: 'transport', icon: Car, label: 'Transportation', color: '#3498db' },
    { value: 'accommodation', icon: Hotel, label: 'Accommodation', color: '#9b59b6' },
    { value: 'food', icon: Utensils, label: 'Food & Dining', color: '#e74c3c' },
    { value: 'activities', icon: Camera, label: 'Activities', color: '#f39c12' },
    { value: 'shopping', icon: ShoppingBag, label: 'Shopping', color: '#2ecc71' },
    { value: 'other', icon: DollarSign, label: 'Other', color: '#95a5a6' }
  ];

  useEffect(() => {
    loadTrips();
  }, []);

  useEffect(() => {
    if (selectedTrip) {
      loadTripData(selectedTrip.id);
    }
  }, [selectedTrip]);

  const loadTrips = () => {
    const savedTrips = localStorage.getItem('userTrips');
    if (savedTrips) {
      const parsedTrips = JSON.parse(savedTrips);
      setTrips(parsedTrips);
    }
  };

  const loadTripData = (tripId) => {
    const tripExpenses = localStorage.getItem(`expenses_${tripId}`);
    const tripBudget = localStorage.getItem(`budget_${tripId}`);
    
    if (tripExpenses) {
      setExpenses(JSON.parse(tripExpenses));
    } else {
      setExpenses([]);
    }
    
    if (tripBudget) {
      setBudget(parseFloat(tripBudget));
    } else {
      setBudget(selectedTrip.budget || 0);
    }
  };

  const saveTripData = (tripId, updatedExpenses, updatedBudget) => {
    localStorage.setItem(`expenses_${tripId}`, JSON.stringify(updatedExpenses));
    if (updatedBudget !== undefined) {
      localStorage.setItem(`budget_${tripId}`, updatedBudget.toString());
    }
  };

  const addExpense = () => {
    if (!newExpense.title || !newExpense.amount || !selectedTrip) return;

    const expense = {
      id: Date.now().toString(),
      ...newExpense,
      amount: parseFloat(newExpense.amount),
      createdAt: new Date().toISOString()
    };

    const updatedExpenses = [...expenses, expense];
    setExpenses(updatedExpenses);
    saveTripData(selectedTrip.id, updatedExpenses);
    
    setNewExpense({
      title: '',
      amount: '',
      category: 'food',
      date: new Date().toISOString().split('T')[0],
      notes: ''
    });
    setIsAddingExpense(false);
  };

  const updateExpense = () => {
    if (!editingExpense || !editingExpense.title || !editingExpense.amount) return;

    const updatedExpenses = expenses.map(expense =>
      expense.id === editingExpense.id 
        ? { ...editingExpense, amount: parseFloat(editingExpense.amount) }
        : expense
    );

    setExpenses(updatedExpenses);
    saveTripData(selectedTrip.id, updatedExpenses);
    setEditingExpense(null);
  };

  const deleteExpense = (expenseId) => {
    const updatedExpenses = expenses.filter(expense => expense.id !== expenseId);
    setExpenses(updatedExpenses);
    saveTripData(selectedTrip.id, updatedExpenses);
  };

  const updateBudget = (newBudget) => {
    const budgetValue = parseFloat(newBudget) || 0;
    setBudget(budgetValue);
    saveTripData(selectedTrip.id, expenses, budgetValue);
  };

  const getBudgetStats = () => {
    const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);
    const remaining = budget - totalExpenses;
    const percentageUsed = budget > 0 ? (totalExpenses / budget) * 100 : 0;
    
    const categoryTotals = expenseCategories.map(category => ({
      ...category,
      total: expenses
        .filter(expense => expense.category === category.value)
        .reduce((sum, expense) => sum + expense.amount, 0)
    })).filter(category => category.total > 0);

    return {
      totalExpenses,
      remaining,
      percentageUsed,
      categoryTotals,
      status: remaining >= 0 ? 'good' : 'over'
    };
  };

  if (!selectedTrip) {
    return (
      <div className="budget-container">
        <div className="budget-header">
          <h1>Budget Tracker</h1>
          <p>Track expenses and manage your travel budget</p>
        </div>

        <div className="trips-selection">
          <h2>Select a Trip</h2>
          {trips.length === 0 ? (
            <div className="no-trips">
              <DollarSign size={64} />
              <h3>No trips found</h3>
              <p>Create a trip first to start tracking expenses</p>
            </div>
          ) : (
            <div className="trips-grid">
              {trips.map(trip => {
                const savedExpenses = localStorage.getItem(`expenses_${trip.id}`);
                const tripExpenses = savedExpenses ? JSON.parse(savedExpenses) : [];
                const totalSpent = tripExpenses.reduce((sum, exp) => sum + exp.amount, 0);
                
                return (
                  <div key={trip.id} className="trip-budget-card">
                    <div className="trip-card-header">
                      <h3>{trip.title}</h3>
                      <span className="trip-dates">{trip.startDate} - {trip.endDate}</span>
                    </div>
                    <div className="trip-budget-info">
                      <div className="budget-stat">
                        <span className="stat-label">Budget</span>
                        <span className="stat-value">${trip.budget || 0}</span>
                      </div>
                      <div className="budget-stat">
                        <span className="stat-label">Spent</span>
                        <span className="stat-value spent">${totalSpent}</span>
                      </div>
                      <div className="budget-stat">
                        <span className="stat-label">Remaining</span>
                        <span className={`stat-value ${(trip.budget || 0) - totalSpent >= 0 ? 'positive' : 'negative'}`}>
                          ${((trip.budget || 0) - totalSpent).toFixed(2)}
                        </span>
                      </div>
                    </div>
                    <button 
                      className="select-trip-btn"
                      onClick={() => setSelectedTrip(trip)}
                    >
                      Manage Budget
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  }

  const stats = getBudgetStats();

  return (
    <div className="budget-container">
      <div className="budget-header">
        <div className="header-content">
          <button 
            className="back-btn"
            onClick={() => setSelectedTrip(null)}
          >
            ← Back to Trips
          </button>
          <div>
            <h1>{selectedTrip.title}</h1>
            <p>{selectedTrip.destination} • Budget Tracking</p>
          </div>
        </div>
      </div>

      <div className="budget-overview">
        <div className="budget-card">
          <div className="budget-input-section">
            <label>Total Budget</label>
            <div className="budget-input">
              <DollarSign size={20} />
              <input
                type="number"
                value={budget}
                onChange={(e) => updateBudget(e.target.value)}
                placeholder="Set your budget"
              />
            </div>
          </div>
        </div>

        <div className="stats-cards">
          <div className="stat-card">
            <div className="stat-icon spent">
              <TrendingUp size={24} />
            </div>
            <div className="stat-content">
              <h3>Total Spent</h3>
              <p className="stat-number">${stats.totalExpenses.toFixed(2)}</p>
            </div>
          </div>

          <div className="stat-card">
            <div className={`stat-icon ${stats.status}`}>
              {stats.status === 'good' ? <CheckCircle size={24} /> : <AlertTriangle size={24} />}
            </div>
            <div className="stat-content">
              <h3>Remaining</h3>
              <p className={`stat-number ${stats.status}`}>${stats.remaining.toFixed(2)}</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon usage">
              <TrendingDown size={24} />
            </div>
            <div className="stat-content">
              <h3>Budget Used</h3>
              <p className="stat-number">{stats.percentageUsed.toFixed(1)}%</p>
            </div>
          </div>
        </div>
      </div>

      {budget > 0 && (
        <div className="budget-progress">
          <div className="progress-header">
            <span>Budget Progress</span>
            <span>{stats.percentageUsed.toFixed(1)}%</span>
          </div>
          <div className="progress-bar">
            <div 
              className={`progress-fill ${stats.status}`}
              style={{ width: `${Math.min(stats.percentageUsed, 100)}%` }}
            />
          </div>
        </div>
      )}

      <div className="budget-content">
        <div className="expenses-section">
          <div className="section-header">
            <h2>Expenses</h2>
            <button 
              className="add-expense-btn"
              onClick={() => setIsAddingExpense(true)}
            >
              <Plus size={20} />
              Add Expense
            </button>
          </div>

          {isAddingExpense && (
            <div className="expense-form">
              <h4>Add New Expense</h4>
              <div className="form-grid">
                <input
                  type="text"
                  placeholder="Expense title"
                  value={newExpense.title}
                  onChange={(e) => setNewExpense({...newExpense, title: e.target.value})}
                />
                <input
                  type="number"
                  placeholder="Amount"
                  value={newExpense.amount}
                  onChange={(e) => setNewExpense({...newExpense, amount: e.target.value})}
                />
                <select
                  value={newExpense.category}
                  onChange={(e) => setNewExpense({...newExpense, category: e.target.value})}
                >
                  {expenseCategories.map(category => (
                    <option key={category.value} value={category.value}>{category.label}</option>
                  ))}
                </select>
                <input
                  type="date"
                  value={newExpense.date}
                  onChange={(e) => setNewExpense({...newExpense, date: e.target.value})}
                />
              </div>
              <textarea
                placeholder="Notes (optional)"
                value={newExpense.notes}
                onChange={(e) => setNewExpense({...newExpense, notes: e.target.value})}
              />
              <div className="form-actions">
                <button 
                  className="cancel-btn"
                  onClick={() => {
                    setIsAddingExpense(false);
                    setNewExpense({
                      title: '',
                      amount: '',
                      category: 'food',
                      date: new Date().toISOString().split('T')[0],
                      notes: ''
                    });
                  }}
                >
                  Cancel
                </button>
                <button 
                  className="save-btn"
                  onClick={addExpense}
                >
                  <Save size={16} />
                  Add Expense
                </button>
              </div>
            </div>
          )}

          <div className="expenses-list">
            {expenses.length === 0 ? (
              <div className="no-expenses">
                <DollarSign size={48} />
                <h3>No expenses recorded</h3>
                <p>Start tracking your travel expenses</p>
                <button 
                  className="add-first-expense"
                  onClick={() => setIsAddingExpense(true)}
                >
                  Add your first expense
                </button>
              </div>
            ) : (
              expenses
                .sort((a, b) => new Date(b.date) - new Date(a.date))
                .map(expense => {
                  const category = expenseCategories.find(cat => cat.value === expense.category);
                  const CategoryIcon = category?.icon || DollarSign;
                  
                  return (
                    <div key={expense.id} className="expense-item">
                      {editingExpense?.id === expense.id ? (
                        <div className="expense-edit-form">
                          <input
                            type="text"
                            value={editingExpense.title}
                            onChange={(e) => setEditingExpense({...editingExpense, title: e.target.value})}
                          />
                          <input
                            type="number"
                            value={editingExpense.amount}
                            onChange={(e) => setEditingExpense({...editingExpense, amount: e.target.value})}
                          />
                          <select
                            value={editingExpense.category}
                            onChange={(e) => setEditingExpense({...editingExpense, category: e.target.value})}
                          >
                            {expenseCategories.map(cat => (
                              <option key={cat.value} value={cat.value}>{cat.label}</option>
                            ))}
                          </select>
                          <div className="edit-actions">
                            <button onClick={() => setEditingExpense(null)}>
                              <X size={14} />
                            </button>
                            <button onClick={updateExpense}>
                              <Save size={14} />
                            </button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <div className="expense-icon" style={{ backgroundColor: category?.color }}>
                            <CategoryIcon size={16} />
                          </div>
                          <div className="expense-content">
                            <div className="expense-header">
                              <h4>{expense.title}</h4>
                              <span className="expense-amount">${expense.amount}</span>
                            </div>
                            <div className="expense-meta">
                              <span className="expense-category">{category?.label}</span>
                              <span className="expense-date">{expense.date}</span>
                            </div>
                            {expense.notes && (
                              <p className="expense-notes">{expense.notes}</p>
                            )}
                          </div>
                          <div className="expense-actions">
                            <button 
                              onClick={() => setEditingExpense(expense)}
                              className="edit-btn"
                            >
                              <Edit3 size={14} />
                            </button>
                            <button 
                              onClick={() => deleteExpense(expense.id)}
                              className="delete-btn"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  );
                })
            )}
          </div>
        </div>

        {stats.categoryTotals.length > 0 && (
          <div className="categories-section">
            <h2>Spending by Category</h2>
            <div className="categories-list">
              {stats.categoryTotals
                .sort((a, b) => b.total - a.total)
                .map(category => {
                  const CategoryIcon = category.icon;
                  const percentage = stats.totalExpenses > 0 ? (category.total / stats.totalExpenses) * 100 : 0;
                  
                  return (
                    <div key={category.value} className="category-item">
                      <div className="category-header">
                        <div className="category-info">
                          <div className="category-icon" style={{ backgroundColor: category.color }}>
                            <CategoryIcon size={16} />
                          </div>
                          <span className="category-name">{category.label}</span>
                        </div>
                        <span className="category-amount">${category.total.toFixed(2)}</span>
                      </div>
                      <div className="category-progress">
                        <div 
                          className="category-progress-fill"
                          style={{ 
                            width: `${percentage}%`,
                            backgroundColor: category.color 
                          }}
                        />
                      </div>
                      <span className="category-percentage">{percentage.toFixed(1)}%</span>
                    </div>
                  );
                })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BudgetTracker;
