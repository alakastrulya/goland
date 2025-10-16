import React from 'react';
import './HabitStats.css';

const HabitStats = ({ habits }) => {
  const totalHabits = habits.length;
  const completedToday = habits.filter(habit => {
    const today = new Date().toISOString().split('T')[0];
    return habit.completions.some(c => c.date === today);
  }).length;

  const totalCompletions = habits.reduce(
    (total, habit) => total + (habit.completions?.length || 0), 0
  );

  const successRate = totalHabits > 0 
    ? Math.round((completedToday / totalHabits) * 100) 
    : 0;

  const getCategoryStats = () => {
    const categories = {};
    habits.forEach(habit => {
      categories[habit.category] = (categories[habit.category] || 0) + 1;
    });
    return categories;
  };

  const categoryStats = getCategoryStats();

  return (
    <div className="habit-stats">
      <h3>Habit statistics</h3>
      
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{totalHabits}</div>
          <div className="stat-label">Total habits</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-value">{completedToday}</div>
          <div className="stat-label">Completed today</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-value">{totalCompletions}</div>
          <div className="stat-label">Total completed</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-value">{successRate}%</div>
          <div className="stat-label">Success rate</div>
        </div>
      </div>

      <div className="category-stats">
        <h4>Categorization</h4>
        <div className="categories-list">
          {Object.entries(categoryStats).map(([category, count]) => (
            <div key={category} className="category-item">
              <span className="category-name">{category}</span>
              <span className="category-count">{count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HabitStats;