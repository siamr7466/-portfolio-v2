import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import ExperienceSection from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import AdminLayout from "./components/admin/AdminLayout";
import AdminLogin from "./components/admin/AdminLogin";
import AdminDashboard from "./components/admin/AdminDashboard";
import AdminExperience from "./components/admin/AdminExperience";
import AdminSettings from "./components/admin/AdminSettings";
import { motion } from "motion/react";

function Portfolio() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <ExperienceSection />
      <Contact />
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <motion.main 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="relative selection:bg-ink selection:text-bg"
    >
      <Routes>
        <Route path="/" element={<Portfolio />} />
        
        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="experience" element={<AdminExperience />} />
          <Route path="settings" element={<AdminSettings />} />
        </Route>
      </Routes>
    </motion.main>
  );
}

