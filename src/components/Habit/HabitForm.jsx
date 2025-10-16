import React, { useState, useEffect } from 'react';
import Button from '../UI/Button';
import './HabitForm.css';

const HabitForm = ({ habit, onSubmit, onCancel, isEditing = false }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    frequency: 'daily',
    target: 1,
    category: 'health'
  });

  useEffect(() => {
    if (habit && isEditing) {
      setFormData({
        title: habit.title || '',
        description: habit.description || '',
        frequency: habit.frequency || 'daily',
        target: habit.target || 1,
        category: habit.category || 'health'
      });
    }
  }, [habit, isEditing]);

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? parseInt(value) : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="habit-form-overlay">
      <div className="habit-form">
        <h3>{isEditing ? 'Edit a habit' : 'A new habit'}</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Name of the habit </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              placeholder="For example: Morning exercises"
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="3"
              placeholder="A brief description of the habit..."
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="frequency">Execution frequency </label>
              <select
                id="frequency"
                name="frequency"
                value={formData.frequency}
                onChange={handleChange}
              >
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="target">Goal (once per period)</label>
              <input
                type="number"
                id="target"
                name="target"
                value={formData.target}
                onChange={handleChange}
                min="1"
                max="30"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
              <option value="health">Health</option>
              <option value="sport">Sport</option>
              <option value="education">Education</option>
              <option value="work">Work</option>
              <option value="personal">Personal</option>
            </select>
          </div>

          <div className="form-actions">
            <Button type="button" variant="secondary" onClick={onCancel}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              {isEditing ? 'Update' : 'Create'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default HabitForm;