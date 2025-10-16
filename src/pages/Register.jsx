"use client";

import { useState } from "react";
import RegisterModal from "../components/RegisterModal";

const Register = () => {
  const [isOpen] = useState(true);

  return (
    <div>
      <RegisterModal isOpen={isOpen} onClose={() => window.location.href = "/login"} />
    </div>
  );
};

export default Register;