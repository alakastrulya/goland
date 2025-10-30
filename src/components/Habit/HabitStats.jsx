import "./HabitStats.css"

const HabitStats = ({ habits = [] }) => {
  const totalHabits = habits.length

  const completedToday = habits.filter((habit) => {
    const today = new Date().toISOString().split("T")[0]
    return habit.completions?.some((c) => c.date === today)
  }).length

  const totalCompletions = habits.reduce((sum, habit) => {
    return sum + (habit.completions?.length || 0)
  }, 0)

  const completionRate = totalHabits > 0 ? Math.round((completedToday / totalHabits) * 100) : 0

  return (
    <div className="habit-stats">
      <div className="stat-card">
        <div className="stat-value">{totalHabits}</div>
        <div className="stat-label">Total Habits</div>
      </div>

      <div className="stat-card">
        <div className="stat-value">{completedToday}</div>
        <div className="stat-label">Completed Today</div>
      </div>

      <div className="stat-card">
        <div className="stat-value">{totalCompletions}</div>
        <div className="stat-label">Total Completions</div>
      </div>

      <div className="stat-card">
        <div className="stat-value">{completionRate}%</div>
        <div className="stat-label">Completion Rate</div>
      </div>
    </div>
  )
}

export default HabitStats
