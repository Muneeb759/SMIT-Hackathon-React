// src/components/FAB.jsx
import React from "react";
import { motion } from "framer-motion";

export default function FAB() {
  const openAddModal = () => {
    window.dispatchEvent(new CustomEvent("open-add-student"));
  };

  return (
    <motion.button
      className="fab"
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      onClick={openAddModal}
      title="Add New Student"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 5v14M5 12h14"
          stroke="#fff"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    </motion.button>
  );
}
