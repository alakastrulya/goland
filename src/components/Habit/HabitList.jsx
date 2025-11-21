"use client"

import { useState, useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import HabitItem from "./HabitItem"
import HabitForm from "./HabitForm"
import Button from "../UI/Button"
import LoadingSpinner from "../UI/LoadingSpinner"
import { fetchHabits, createHabit, updateHabit, deleteHabit, markHabitComplete } from "../../redux/features/habitsSlice"
import "./HabitList.css"

const HabitList = () => {
  const dispatch = useDispatch()
  const { habits, loading, error } = useSelector((state) => state.habits)
  const [showForm, setShowForm] = useState(false)
  const [editingHabit, setEditingHabit] = useState(null)

  useEffect(() => {
    dispatch(fetchHabits())
  }, [dispatch])

  const handleCreateHabit = async (habitData) => {
    try {
      await dispatch(createHabit(habitData)).unwrap()
      setShowForm(false)
    } catch (err) {
      console.error("Error creating habit:", err)
    }
  }

const handleUpdateHabit = async (id, habitData) => {
  try {
    await dispatch(updateHabit({ id, habitData })).unwrap() // ← habitData, а не data
    setEditingHabit(null)
  } catch (err) {
    console.error("Error updating habit:", err)
  }
}
  const handleDeleteHabit = async (id) => {
    if (!window.confirm("Are you sure you want to remove this habit?")) {
      return
    }

    try {
      await dispatch(deleteHabit(id)).unwrap()
    } catch (err) {
      console.error("Error deleting habit:", err)
    }
  }

  const handleToggleComplete = async (id) => {
    try {
      const today = new Date().toISOString().split("T")[0]
      await dispatch(markHabitComplete({ id, date: today })).unwrap()
    } catch (err) {
      console.error("Error marking habit:", err)
    }
  }

  if (loading) {
    return <LoadingSpinner />
  }

  if (error) {
    return (
      <div className="error-message">
        {error}
        <Button onClick={() => dispatch(fetchHabits())}>Try again</Button>
      </div>
    )
  }

  return (
    <div className="habit-list">
      <div className="habit-list-header">
        <h2>My habits</h2>
        <Button onClick={() => setShowForm(true)}>+ A new habit</Button>
      </div>

      <div className="habits-grid">
        {habits.length === 0 ? (
          <div className="empty-state">
            <h3>You don't have any habits yet.</h3>
            <p>Create your first habit to start tracking your progress!</p>
            <Button onClick={() => setShowForm(true)}>Create your first habit</Button>
          </div>
        ) : (
          habits.map((habit) => (
            <HabitItem
              key={`${habit.id}-${habit.logs?.length || 0}`}              
              habit={habit}
              onEdit={setEditingHabit}
              onDelete={handleDeleteHabit}
              onToggleComplete={handleToggleComplete}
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
