import React, { useState, useEffect } from 'react';
import HabitStats from '../components/Habit/HabitStats';
import './Dashboard.css';

const Dashboard = () => {
  const [habits, setHabits] = useState([]);
  const [recentCompletions, setRecentCompletions] = useState([]);

  // Заглушка для данных
  useEffect(() => {
    const mockHabits = [
      {
        id: 1,
        title: 'Morning exercises',
        completions: [
          { date: '2024-01-15' },
          { date: '2024-01-16' },
          { date: '2024-01-17' }
        ]
      },
      {
        id: 2,
        title: 'Reading a book',
        completions: [
          { date: '2024-01-16' },
          { date: '2024-01-17' }
        ]
      }
    ];
    setHabits(mockHabits);

    const mockCompletions = [
      { habitTitle: 'Morning exercises', date: '2025-01-17' },
      { habitTitle: 'Reading a book', date: '2025-01-17' },
      { habitTitle: 'Morning exercises', date: '2025-01-16' }
    ];
    setRecentCompletions(mockCompletions);
  }, []);

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      <p className="dashboard-subtitle">Overview of progress:</p>
      
      <div className="dashboard-content">
        <div className="dashboard-main">
          <HabitStats habits={habits} />
        </div>
        
        <div className="dashboard-sidebar">
          <div className="recent-activity">
            <h3>Recent activity</h3>
            {recentCompletions.length === 0 ? (
              <p className="no-activity">There is no activity yet</p>
            ) : (
              <ul className="activity-list">
                {recentCompletions.map((completion, index) => (
                  <li key={index} className="activity-item">
                    <span className="activity-habit">{completion.habitTitle}</span>
                    <span className="activity-date">
                      {new Date(completion.date).toLocaleDateString('ru-RU')}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;