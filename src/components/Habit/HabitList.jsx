import React, { useState, useEffect } from 'react';
import HabitItem from './HabitItem';
import HabitForm from './HabitForm';
import Button from '../UI/Button';
import LoadingSpinner from '../UI/LoadingSpinner';
import { habitAPI } from '../../services/api';
import './HabitList.css';

const HabitList = () => {
  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingHabit, setEditingHabit] = useState(null);

  // Загрузка привычек с бэкенда
  const loadHabits = async () => {
    try {
      setLoading(true);
      // В реальном приложении здесь будет вызов API
      // const response = await habitAPI.getAll();
      // setHabits(response.data);
      
      // Заглушка для демонстрации
      setTimeout(() => {
        const mockHabits = [
          {
            id: 1,
            title: 'Morning exercises',
            description: '15 minutes of exercise every morning',
            frequency: 'daily',
            target: 7,
            category: 'health',
            completions: [
              { date: '2025-01-15' },
              { date: '2025-01-16' },
              { date: '2025-01-17' }
            ]
          },
          {
            id: 2,
            title: 'Reading a book',
            description: 'Read for 30 minutes before going to bed',
            frequency: 'daily',
            target: 7,
            category: 'education',
            completions: [
              { date: '2025-01-16' },
              { date: '2025-01-17' }
            ]
          }
        ];
        setHabits(mockHabits);
        setLoading(false);
      }, 1000);
    } catch (err) {
      setError('Error loading habits');
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHabits();
  }, []);

  // Создание новой привычки
  const handleCreateHabit = async (habitData) => {
    try {
      // В реальном приложении:
      // const response = await habitAPI.create(habitData);
      // setHabits(prev => [...prev, response.data]);
      
      const newHabit = {
        id: Date.now(),
        ...habitData,
        completions: []
      };
      setHabits(prev => [...prev, newHabit]);
      setShowForm(false);
    } catch (err) {
      setError('Error when creating a habit');
    }
  };

  // Обновление привычки
  const handleUpdateHabit = async (id, habitData) => {
    try {
      // В реальном приложении:
      // await habitAPI.update(id, habitData);
      
      setHabits(prev => prev.map(habit => 
        habit.id === id ? { ...habit, ...habitData } : habit
      ));
      setEditingHabit(null);
    } catch (err) {
      setError('Error updating a habit');
    }
  };

  // Удаление привычки
  const handleDeleteHabit = async (id) => {
    if (!window.confirm('Are you sure you want to remove this habit?')) {
      return;
    }

    try {
      // В реальном приложении:
      // await habitAPI.delete(id);
      
      setHabits(prev => prev.filter(habit => habit.id !== id));
    } catch (err) {
      setError('Error when deleting a habit');
    }
  };

  // Отметка выполнения привычки
  const handleToggleComplete = async (id) => {
    try {
      const today = new Date().toISOString().split('T')[0];
      
      // В реальном приложении:
      // await habitAPI.markCompleted(id, today);
      
      setHabits(prev => prev.map(habit => {
        if (habit.id === id) {
          const isAlreadyCompleted = habit.completions.some(
            c => c.date === today
          );
          
          if (isAlreadyCompleted) {
            return {
              ...habit,
              completions: habit.completions.filter(c => c.date !== today)
            };
          } else {
            return {
              ...habit,
              completions: [...habit.completions, { date: today }]
            };
          }
        }
        return habit;
      }));
    } catch (err) {
      setError('Error when marking progress');
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <div className="error-message">
        <p>{error}</p>
        <Button onClick={loadHabits}>Try again</Button>
      </div>
    );
  }

  return (
    <div className="habit-list">
      <div className="habit-list-header">
        <h2>My habits</h2>
        <Button 
          variant="primary" 
          onClick={() => setShowForm(true)}
        >
          + A new habit
        </Button>
      </div>

      <div className="habits-grid">
        {habits.length === 0 ? (
          <div className="empty-state">
            <h3>You don't have any habits yet.</h3>
            <p>Create your first habit to start tracking your progress!</p>
            <Button 
              variant="primary" 
              onClick={() => setShowForm(true)}
            >
              Create your first habit
            </Button>
          </div>
        ) : (
          habits.map(habit => (
            <HabitItem
              key={habit.id}
              habit={habit}
              onEdit={setEditingHabit}
              onDelete={handleDeleteHabit}
              onToggleComplete={handleToggleComplete}
            />
          ))
        )}
      </div>

      {showForm && (
        <HabitForm
          onSubmit={handleCreateHabit}
          onCancel={() => setShowForm(false)}
        />
      )}

      {editingHabit && (
        <HabitForm
          habit={editingHabit}
          onSubmit={(data) => handleUpdateHabit(editingHabit.id, data)}
          onCancel={() => setEditingHabit(null)}
          isEditing={true}
        />
      )}
    </div>
  );
};

export default HabitList;