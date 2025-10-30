"use client"

import { useState, useEffect } from "react"
import HabitItem from "./HabitItem"
import HabitForm from "./HabitForm"
import Button from "../UI/Button"
import LoadingSpinner from "../UI/LoadingSpinner"
import { habitAPI } from "../../services/api"
import "./HabitList.css"

const HabitList = () => {
  const [habits, setHabits] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [editingHabit, setEditingHabit] = useState(null)

  const loadHabits = async () => {
    try {
      setLoading(true)
      const response = await habitAPI.getAll()
      setHabits(response.data)
      setError(null)
      setLoading(false)
    } catch (err) {
      setError("Error loading habits")
      setLoading(false)
      console.error("Load habits error:", err)
    }
  }

  useEffect(() => {
    loadHabits()
  }, [])

  const handleCreateHabit = async (habitData) => {
    try {
      const response = await habitAPI.create(habitData)
      setHabits((prev) => [...prev, response.data])
      setShowForm(false)
      setError(null)
    } catch (err) {
      setError("Error when creating a habit")
      console.error("Create habit error:", err)
    }
  }

  const handleUpdateHabit = async (id, habitData) => {
    try {
      const response = await habitAPI.update(id, habitData)
      setHabits((prev) => prev.map((habit) => (habit.id === id ? response.data : habit)))
      setEditingHabit(null)
      setError(null)
      await loadHabits()
    } catch (err) {
      setError("Error updating a habit")
      console.error("Update habit error:", err)
    }
  }

  const handleDeleteHabit = async (id) => {
    if (!window.confirm("Are you sure you want to remove this habit?")) {
      return
    }

    try {
      await habitAPI.delete(id)
      setHabits((prev) => prev.filter((habit) => habit.id !== id))
      setError(null)
    } catch (err) {
      setError("Error when deleting a habit")
      console.error("Delete habit error:", err)
    }
  }

  const handleToggleComplete = async (id) => {
    try {
      const today = new Date().toISOString().split("T")[0]
      await habitAPI.markCompleted(id, today)

      await loadHabits()
      setError(null)
    } catch (err) {
      setError("Error when marking progress")
      console.error("Toggle complete error:", err)
    }
  }

  if (loading) {
    return <LoadingSpinner />
  }

  if (error) {
    return (
      <div className="error-container">
        <p className="error-message">{error}</p>
        <Button onClick={loadHabits}>Try again</Button>
      </div>
    )
  }

  return (
    <div className="habit-list-container">
      <div className="habit-list-header">
        <h2 className="habit-list-title">My habits</h2>
        <Button variant="primary" onClick={() => setShowForm(true)}>
          + A new habit
        </Button>
      </div>

      <div className="habits-grid">
        {habits.length === 0 ? (
          <div className="empty-state">
            <p>You don't have any habits yet.</p>
            <p>Create your first habit to start tracking your progress!</p>
            <Button variant="primary" onClick={() => setShowForm(true)}>
              Create your first habit
            </Button>
          </div>
        ) : (
          habits.map((habit) => (
            <HabitItem
              key={habit.id}
              habit={habit}
              onToggleComplete={() => handleToggleComplete(habit.id)}
              onEdit={() => setEditingHabit(habit)}
              onDelete={() => handleDeleteHabit(habit.id)}
            />
          ))
        )}
      </div>

      {showForm && <HabitForm onSubmit={handleCreateHabit} onCancel={() => setShowForm(false)} />}

      {editingHabit && (
        <HabitForm
          habit={editingHabit}
          onSubmit={(data) => handleUpdateHabit(editingHabit.id, data)}
          onCancel={() => setEditingHabit(null)}
          isEditing={true}
        />
      )}
    </div>
  )
}

export default HabitList
