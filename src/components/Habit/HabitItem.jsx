import React, { useState } from 'react';
import Button from '../UI/Button';
import './HabitItem.css';

const HabitItem = ({ habit, onEdit, onDelete, onToggleComplete }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const getCategoryColor = (category) => {
    const colors = {
      health: 'var(--success-color)',
      sport: 'var(--primary-purple)',
      education: 'var(--accent-lilac)',
      work: 'var(--secondary-purple)',
      personal: 'var(--text-light)'
    };
    return colors[category] || colors.personal;
  };

  const getFrequencyText = (frequency) => {
    const texts = {
      daily: 'daily',
      weekly: 'weekly',
      monthly: 'monthly'
    };
    return texts[frequency] || frequency;
  };

  const calculateProgress = () => {
    const completed = habit.completions?.length || 0;
    return Math.min((completed / habit.target) * 100, 100);
  };

  return (
    <div className="habit-item">
      <div className="habit-header">
        <div className="habit-info">
          <h4 className="habit-title">{habit.title}</h4>
          <div className="habit-meta">
            <span 
              className="habit-category"
              style={{ backgroundColor: getCategoryColor(habit.category) }}
            >
              {habit.category}
            </span>
            <span className="habit-frequency">
              {getFrequencyText(habit.frequency)} • purpose: {habit.target} times
            </span>
          </div>
        </div>
        
        <div className="habit-actions">
          <Button
            variant="success"
            size="small"
            onClick={() => onToggleComplete(habit.id)}
          >
            ☑️ Done
          </Button>
          <Button
            variant="secondary"
            size="small"
            onClick={() => onEdit(habit)}
          >
            ✒️
          </Button>
          <Button
            variant="danger"
            size="small"
            onClick={() => onDelete(habit.id)}
          >
            🗑️
          </Button>
        </div>
      </div>

      {habit.description && (
        <p className="habit-description">{habit.description}</p>
      )}

      <div className="habit-progress">
        <div className="progress-bar">
          <div 
            className="progress-fill"
            style={{ width: `${calculateProgress()}%` }}
          ></div>
        </div>
        <span className="progress-text">
          {habit.completions?.length || 0} / {habit.target}
        </span>
      </div>

      <button 
        className="expand-btn"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        {isExpanded ? 'Hide details' : 'Show details'}
      </button>

      {isExpanded && habit.completions && (
        <div className="habit-details">
          <h5>Completion history:</h5>
          <ul>
            {habit.completions.map((completion, index) => (
              <li key={index}>
                {new Date(completion.date).toLocaleDateString('ru-RU')}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default HabitItem;