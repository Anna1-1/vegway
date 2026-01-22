import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, ArrowLeft } from 'lucide-react';

const NotFound = () => {
  return (
    <>
      <Helmet>
        <title>404 - Page Not Found | VegWay</title>
        <meta name="description" content="Oops! The page you're looking for doesn't exist." />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-green-50 via-lime-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl"
        >
          <div className="mb-8">
            <h1 className="text-9xl font-bold gradient-text mb-4">404</h1>
            <h2 className="text-4xl font-bold mb-4">Oops! Page Not Found</h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
              Looks like this page took a detour to the farmers market and didn't come back! 🥬
            </p>
          </div>

          <img className="rounded-3xl shadow-2xl mb-8 mx-auto max-w-md" alt="Lost vegetables illustration" src="https://images.unsplash.com/photo-1552642500-dc75c4bd47c2" />

          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/">
              <button className="btn-primary flex items-center gap-2">
                <Home className="w-5 h-5" />
                Go Home
              </button>
            </Link>
            <button onClick={() => window.history.back()} className="btn-secondary flex items-center gap-2">
              <ArrowLeft className="w-5 h-5" />
              Go Back
            </button>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default NotFound;