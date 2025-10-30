"use client"

import { useState } from "react"
import RegisterModal from "../../components/modals/RegisterModal"
import "./Register.css"

const Register = () => {
  const [isOpen] = useState(true)

  return (
    <div className="register-page">
      <RegisterModal isOpen={isOpen} onClose={() => {}} />
    </div>
  )
}

export default Register
