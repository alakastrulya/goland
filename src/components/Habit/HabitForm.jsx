"use client"

import { useState, useEffect } from "react"
import Button from "../UI/Button"
import "./HabitForm.css"

const HabitForm = ({ habit, onSubmit, onCancel, isEditing = false }) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    frequency: "daily",
    target: 1,
    category: "health",
  })

  useEffect(() => {
    if (habit && isEditing) {
      setFormData({
        title: habit.title || "",
        description: habit.description || "",
        frequency: habit.frequency || "daily",
        target: habit.target || 1,
        category: habit.category || "health",
      })
    }
  }, [habit, isEditing])

  const handleChange = (e) => {
    const { name, value, type } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === "number" ? Number.parseInt(value) : value,
    }))
  }

 const handleSubmit = (e) => {
  e.preventDefault()
  if (!formData.title.trim()) return
  if (!formData.target || formData.target < 1) return

  const cleanData = {
    title: formData.title.trim(),
    description: formData.description,
    frequency: formData.frequency,
    target: formData.target,
    category: formData.category,
  }
  onSubmit(cleanData)
}

  return (
    <div className="habit-form-overlay">
      <div className="habit-form">
        <h3>{isEditing ? "Edit a habit" : "A new habit"}</h3>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name of the habit</label>
            <input type="text" name="title" value={formData.title} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea name="description" value={formData.description} onChange={handleChange} rows="3" />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Execution frequency</label>
              <select name="frequency" value={formData.frequency} onChange={handleChange}>
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
              </select>
            </div>

            <div className="form-group">
              <label>Goal (once per period)</label>
              <input type="number" name="target" value={formData.target} onChange={handleChange} min="1" required />
            </div>
          </div>

          <div className="form-group">
            <label>Category</label>
            <select name="category" value={formData.category} onChange={handleChange}>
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
              {isEditing ? "Update" : "Create"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default HabitForm
