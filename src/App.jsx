// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Sidebar from "./components/Sidebar";
import Layout from "./components/Layout";
import DashboardPage from "./pages/DashboardPage";
import StudentsPage from "./pages/StudentsPage";
import About from "./pages/About";
import "./styles.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Layout />}>
          <Route index element={
            <motion.div initial={{opacity:0, y:8}} animate={{opacity:1, y:0}} exit={{opacity:0, y:-8}} transition={{duration:0.18}}>
              <DashboardPage />
            </motion.div>
          } />
          <Route path="students" element={
            <motion.div initial={{opacity:0, x:8}} animate={{opacity:1, x:0}} exit={{opacity:0, x:-8}} transition={{duration:0.18}}>
              <StudentsPage />
            </motion.div>
          } />
          <Route path="about" element={
            <motion.div initial={{opacity:0, y:8}} animate={{opacity:1, y:0}} exit={{opacity:0, y:-8}} transition={{duration:0.18}}>
              <About />
            </motion.div>
          } />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <Router>
      <div className="app-shell">
        <Sidebar />
        <div className="content-area">
          <AnimatedRoutes />
        </div>
        <ToastContainer position="bottom-right" />
      </div>
    </Router>
  );
}
