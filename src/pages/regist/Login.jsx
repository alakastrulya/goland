"use client";
import './Login.css'; 

import { useState } from "react";
import LoginModal from "../../components/modals/LoginModal";

const Login = () => {
  const [isOpen] = useState(true);

  return (
    <div className="login-page">
      <LoginModal isOpen={isOpen} onClose={() => {}} />
    </div>
  );
};

export default Login;