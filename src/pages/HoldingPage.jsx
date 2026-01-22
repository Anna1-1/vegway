import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Leaf, Sun, Moon } from 'lucide-react';

const HoldingPage = ({ darkMode, toggleDarkMode }) => {
  return (
    <>
      <Helmet>
        <title>Refreshing Things... - VegWay</title>
        <meta name="description" content="VegWay is currently being refreshed. Please check back soon for more healthy inspiration!" />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-green-50 via-lime-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex flex-col items-center justify-center p-4">
        
        {/* Dark Mode Toggle is placed in the top-right corner */}
        <div className="absolute top-6 right-6">
          <button
            onClick={toggleDarkMode}
            className="p-3 rounded-full glass hover:shadow-md transition-shadow"
            aria-label="Toggle dark mode"
          >
            {darkMode ? (
              <Sun className="w-6 h-6 text-yellow-500" />
            ) : (
              <Moon className="w-6 h-6 text-gray-700" />
            )}
          </button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center"
        >
          {/* Logo and Brand Name */}
          <div className="flex items-center justify-center space-x-3 mb-8">
            <motion.div
              animate={{ rotate: [0, 360, 0] }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            >
              <Leaf className="w-12 h-12 text-green-500" />
            </motion.div>
            <span className="text-5xl font-bold gradient-text leading-tight pb-2">VegWay</span>
          </div>

          {/* Main Message */}
          <h1 className="text-3xl md:text-4xl font-semibold mb-6 max-w-2xl">
            We’re refreshing things — please check back soon for more healthy inspiration 🌱
          </h1>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative max-w-lg mx-auto mt-10"
          >
            <div className="animate-float">
              <img
                className="rounded-3xl shadow-2xl w-full"
                alt="A beautiful, serene plant indicating growth and refreshment"
                src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6" 
              />
            </div>
          </motion.div>
        </motion.div>
        
        <footer className="absolute bottom-6 text-center text-gray-500 dark:text-gray-400 text-sm">
          <p>© {new Date().getFullYear()} VegWay. All rights reserved.</p>
        </footer>
      </div>
    </>
  );
};

export default HoldingPage;