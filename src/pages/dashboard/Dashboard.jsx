"use client"

import { useState, useEffect } from "react"
import HabitStats from "../../components/Habit/HabitStats"
import { habitAPI } from "../../services/api"
import "./Dashboard.css"

const Dashboard = () => {
  const [habits, setHabits] = useState([])
  const [recentCompletions, setRecentCompletions] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadData = async () => {
      try {
        const response = await habitAPI.getAll()
        const habitsData = response.data
        setHabits(habitsData)

        // Extract recent completions
        const completions = []
        habitsData.forEach((habit) => {
          if (habit.completions) {
            habit.completions.forEach((completion) => {
              completions.push({
                habitTitle: habit.title,
                date: completion.date,
              })
            })
          }
        })

        // Sort by date and take last 10
        completions.sort((a, b) => new Date(b.date) - new Date(a.date))
        setRecentCompletions(completions.slice(0, 10))
        setLoading(false)
      } catch (error) {
        console.error("Error loading dashboard data:", error)
        setLoading(false)
      }
    }

    loadData()
  }, [])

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
                <span className="recent-date">{new Date(completion.date).toLocaleDateString("ru-RU")}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default Dashboard
