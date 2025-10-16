// src/components/redux/StoreProvider.jsx
"use client";

import React from "react";
import { Provider } from "react-redux";
import { makeStore } from "../../store";

export default function StoreProvider({ children }) {
  const storeRef = React.useRef();
  if (!storeRef.current) {
    storeRef.current = makeStore();
  }

  return <Provider store={storeRef.current}>{children}</Provider>;
}