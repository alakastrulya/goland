// src/pages/Login.jsx
"use client";

import { useState } from "react";
import LoginModal from "../components/LoginModal";

const Login = () => {
  const [isOpen] = useState(true);

  return (
    <div>
      <LoginModal isOpen={isOpen} onClose={() => {}} />
    </div>
  );
};

export default Login;