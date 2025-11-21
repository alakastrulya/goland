"use client"

import { useState } from "react"
import Button from "../UI/Button"
import "./HabitItem.css"

const HabitItem = ({ habit, onEdit, onDelete, onToggleComplete }) => {
  const [isExpanded, setIsExpanded] = useState(false)

  const getCategoryColor = (category) => {
    const colors = {
      health: "var(--success-color)",
      sport: "var(--primary-purple)",
      education: "var(--accent-lilac)",
      work: "var(--secondary-purple)",
      personal: "var(--text-light)",
    }
    return colors[category] || colors.personal
  }

  const getFrequencyText = (frequency) => {
    const texts = {
      daily: "daily",
      weekly: "weekly",
      monthly: "monthly",
    }
    return texts[frequency] || frequency
  }

  const calculateProgress = () => {
    const completed = habit.logs?.filter((log) => log.done).length || 0
    return Math.min((completed / (habit.target || 1)) * 100, 100)
  }

  const isCompletedToday = () => {
    const today = new Date().toISOString().split("T")[0]
    return habit.logs?.some((log) => log.date === today && log.done) || false
  }

  return (
    <div className="habit-item">
      <div className="habit-header">
        <div className="habit-info">
          <h3 className="habit-title">{habit.title}</h3>
          <div className="habit-meta">
            <span className="habit-category" style={{ backgroundColor: getCategoryColor(habit.category) }}>
              {habit.category}
            </span>
            <span className="habit-frequency">
              {getFrequencyText(habit.frequency)} • purpose: {habit.target || 1} times
            </span>
          </div>
        </div>
        <div className="habit-actions">
          <Button variant={isCompletedToday() ? "success" : "primary"} onClick={() => onToggleComplete(habit.id)}>
            {isCompletedToday() ? "✓ Done" : "☑️ Done"}
          </Button>
          <Button variant="secondary" onClick={() => onEdit(habit)}>
            ✒️
          </Button>
          <Button variant="danger" onClick={() => onDelete(habit.id)}>
            🗑️
          </Button>
        </div>
      </div>

      {habit.description && <p className="habit-description">{habit.description}</p>}

      <div className="habit-progress">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${calculateProgress()}%` }} />
        </div>
        <span className="progress-text">
          {habit.logs?.filter((log) => log.done).length || 0} / {habit.target || 1}
        </span>
      </div>

      <button className="expand-btn" onClick={() => setIsExpanded(!isExpanded)}>
        {isExpanded ? "Hide details" : "Show details"}
      </button>

      {isExpanded && habit.logs && habit.logs.length > 0 && (
        <div className="habit-details">
          <h5>Completion history:</h5>
          <ul>
            {habit.logs
              .filter((log) => log.done)
              .map((log, index) => (
                <li key={index}>{new Date(log.date).toLocaleDateString("ru-RU")}</li>
              ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default HabitItem
