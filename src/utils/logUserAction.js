
// export const logUserAction = async (email, actionType, description) => {
//   const log = {
//     id: Date.now(),
//     username: email || "Guest",
//     action: actionType,
//     meta: description,
//     timestamp: new Date().toISOString(),
//   }

//   const existingLogs = JSON.parse(localStorage.getItem("logs") || "[]")
//   existingLogs.unshift(log)
//   localStorage.setItem("logs", JSON.stringify(existingLogs))

//   console.log("🟢 Logged action:", log)
// }

import { logAPI } from "../services/api"

export const logUserAction = async (action, meta = "") => {
  const token = localStorage.getItem("token")
  if (!token) return

  const payload = {
    action,
    meta,
  }

  try {
    await logAPI.create(payload)
  } catch (err) {
    console.error("Failed to log action:", err)
  }
}