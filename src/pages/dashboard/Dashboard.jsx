"use client"

import { useState, useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { fetchHabits } from "../../redux/features/habitsSlice"
import HabitStats from "../../components/Habit/HabitStats"
import "./Dashboard.css"

const Dashboard = () => {
  const dispatch = useDispatch()
  const { habits, loading } = useSelector((state) => state.habits)
  const [recentCompletions, setRecentCompletions] = useState([])

  useEffect(() => {
    dispatch(fetchHabits())
  }, [dispatch])

  useEffect(() => {
    const completions = []
    habits.forEach((habit) => {
      if (habit.logs) {
        habit.logs.forEach((log) => {
          if (log.done) {
            completions.push({
              habitTitle: habit.title,
              date: log.date,
            })
          }
        })
      }
    })

    completions.sort((a, b) => new Date(b.date) - new Date(a.date))
    setRecentCompletions(completions.slice(0, 10))
  }, [habits])

  if (loading) {
    return <div className="dashboard-loading">Loading...</div>
  }

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Dashboard</h1>
      <p className="dashboard-subtitle">Overview of progress:</p>

      <div className="dashboard-stats">
        <HabitStats habits={habits} />
      </div>

      <div className="dashboard-recent">
        <h2 className="recent-title">Recent activity</h2>
        {recentCompletions.length === 0 ? (
          <p className="empty-message">There is no activity yet</p>
        ) : (
          <ul className="recent-list">
            {recentCompletions.map((completion, index) => (
              <li key={index} className="recent-item">
                <span className="recent-habit">{completion.habitTitle}</span>
                <span className="recent-date">
                  {new Date(completion.date).toLocaleDateString("ru-RU")}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default Dashboard