import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ScrollController from '@/components/ScrollController';
import Home from '@/pages/Home';
import Recipes from '@/pages/Recipes';
import MealPlans from '@/pages/MealPlans';
import Nutrition from '@/pages/Nutrition';
import ShoppingLists from '@/pages/ShoppingLists';
import About from '@/pages/About';
import Contact from '@/pages/Contact';
import Newsletter from '@/pages/Newsletter';
import NotFound from '@/pages/NotFound';
import RecipeDetail from '@/pages/RecipeDetail';
import BlogPost from '@/pages/BlogPost';
import HoldingPage from '@/pages/HoldingPage';
import { featureFlags } from '@/config/featureFlags';

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    try {
      const saved = localStorage.getItem('vegway-dark-mode');
      return saved ? JSON.parse(saved) : false;
    } catch (error) {
      console.error("Failed to parse dark mode from localStorage", error);
      return false;
    }
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('vegway-dark-mode', JSON.stringify(darkMode));
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(prevMode => !prevMode);
  };

  // This is the main router logic.
  // If the holdingPage feature flag is true, we render a minimal router
  // that redirects all traffic to the HoldingPage.
  // Otherwise, we render the full application.
  if (featureFlags.holdingPage) {
    return (
      <Router>
        <div className="min-h-screen flex flex-col bg-bg-primary text-text-primary transition-colors duration-300">
          <Routes>
            <Route path="/please-hold" element={<HoldingPage darkMode={darkMode} toggleDarkMode={toggleDarkMode} />} />
            <Route path="*" element={<Navigate to="/please-hold" replace />} />
          </Routes>
        </div>
      </Router>
    );
  }

  // Render the full application
  return (
    <Router>
      <ScrollController />
      <div className="min-h-screen flex flex-col bg-bg-primary text-text-primary transition-colors duration-300">
        <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/recipes" element={<Recipes />} />
            <Route path="/recipes/:id" element={<RecipeDetail />} />
            <Route path="/meal-plans" element={<MealPlans />} />
            <Route path="/nutrition" element={<Nutrition />} />
            <Route path="/nutrition/:id" element={<BlogPost />} />
            <Route path="/shopping-lists" element={<ShoppingLists />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/newsletter" element={<Newsletter />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        <Toaster />
      </div>
    </Router>
  );
}

export default App;