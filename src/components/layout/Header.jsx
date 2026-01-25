import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X, Moon, Sun, Leaf } from 'lucide-react';
import { featureFlags } from '@/config/featureFlags';

const Header = ({ darkMode, toggleDarkMode }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const getIsDesktop = () => (typeof window !== 'undefined' ? window.innerWidth >= 1024 : false);
  const [isDesktop, setIsDesktop] = useState(getIsDesktop);
  const location = useLocation();

  useEffect(() => {
    const handleResize = () => setIsDesktop(getIsDesktop());
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (isDesktop && mobileMenuOpen) {
      setMobileMenuOpen(false);
    }
  }, [isDesktop, mobileMenuOpen]);

  // Filter navLinks based on feature flags
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Recipes', path: '/recipes' },
    { name: 'Meal Plans', path: '/meal-plans' },
    { name: 'Nutrition', path: '/nutrition' },
    { name: 'Shopping Lists', path: '/shopping-lists' },
    // The 'About' link is now conditional
    featureFlags.about && { name: 'About', path: '/about' },
    // The 'Contact' link is now conditional
    featureFlags.contact && { name: 'Contact', path: '/contact' },
  ].filter(Boolean); // .filter(Boolean) removes any 'false' values from the array

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 glass shadow-md">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
            >
              <Leaf className="w-8 h-8 text-green-500" />
            </motion.div>
            <span className="text-2xl font-bold gradient-text">VegWay</span>
          </Link>

          {/* Desktop Navigation */}
          {isDesktop ? (
            <div className="flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`font-medium transition-colors duration-300 ${
                    isActive(link.path)
                      ? 'text-green-500'
                      : 'text-gray-700 dark:text-gray-300 hover:text-green-500'
                  }`}
                >
                  {link.name}
                </Link>
              ))}

              {/* Dark Mode Toggle */}
              <button
                onClick={toggleDarkMode}
                className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                aria-label="Toggle dark mode"
              >
                {darkMode ? (
                  <Sun className="w-5 h-5 text-yellow-500" />
                ) : (
                  <Moon className="w-5 h-5 text-gray-700" />
                )}
              </button>

              {/* Newsletter CTA - Conditional */}
              {featureFlags.newsletter && (
                <Link to="/newsletter">
                  <button className="btn-primary">
                    Subscribe
                  </button>
                </Link>
              )}
            </div>
          ) : (
            <div className="flex items-center space-x-4">
              <button
                onClick={toggleDarkMode}
                className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                aria-label="Toggle dark mode"
              >
                {darkMode ? (
                  <Sun className="w-5 h-5 text-yellow-500" />
                ) : (
                  <Moon className="w-5 h-5 text-gray-700" />
                )}
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-gray-700 dark:text-gray-300"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          )}
        </div>

        {/* Mobile Menu */}
        {!isDesktop && mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mt-4 pb-4"
          >
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-2 font-medium transition-colors duration-300 ${
                  isActive(link.path)
                    ? 'text-green-500'
                    : 'text-gray-700 dark:text-gray-300 hover:text-green-500'
                }`}
              >
                {link.name}
              </Link>
            ))}
            {/* Newsletter CTA - Conditional */}
            {featureFlags.newsletter && (
              <Link to="/newsletter" onClick={() => setMobileMenuOpen(false)}>
                <button className="btn-primary w-full mt-4">
                  Subscribe
                </button>
              </Link>
            )}
          </motion.div>
        )}
      </nav>
    </header>
  );
};

export default Header;