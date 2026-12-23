import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import UnselectedPage from "./pages/UnselectedPage";
import RecruiterModal from "./components/RecruiterModal";

export default function App() {
  const [recruiterOpen, setRecruiterOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <Navbar onOpenRecruiter={() => setRecruiterOpen(true)} />
      <Routes>
        <Route path="/" element={<HomePage onOpenRecruiter={() => setRecruiterOpen(true)} />} />
        <Route path="/unselected" element={<UnselectedPage />} />
      </Routes>
      {recruiterOpen && <RecruiterModal onClose={() => setRecruiterOpen(false)} />}
    </div>
  );
}
