import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { recipes } from '@/data/recipes';

const Recipes = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Snacks', 'Smoothies'];

  const filteredRecipes = selectedCategory === 'All' 
    ? recipes 
    : recipes.filter(recipe => recipe.category === selectedCategory);

  return (
    <>
      <Helmet>
        <title>Vegan Recipes - VegWay</title>
        <meta name="description" content="Discover delicious plant-based recipes for breakfast, lunch, dinner, snacks, and smoothies." />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-green-50 via-lime-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        {/* Hero Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h1 className="text-5xl lg:text-6xl font-bold mb-6">
                Delicious <span className="gradient-text">Recipes</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                Explore our collection of nutritious, flavorful plant-based recipes that make healthy eating a joy!
              </p>
            </motion.div>

            {/* Category Filter */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                    selectedCategory === category
                      ? 'bg-gradient-to-r from-green-500 to-lime-500 text-white shadow-lg'
                      : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:shadow-md'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Recipe Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredRecipes.map((recipe, index) => (
                <motion.div
                  key={recipe.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Link to={`/recipes/${recipe.id}`}>
                    <div className="glass rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 hover:scale-105">
                      <img className="w-full h-64 object-cover" alt={recipe.title} src="https://images.unsplash.com/photo-1676436293942-99438c6058be" />
                      <div className="p-6">
                        <span className="text-sm text-green-500 font-semibold">{recipe.category}</span>
                        <h2 className="text-2xl font-bold mt-2 mb-3">{recipe.title}</h2>
                        <p className="text-gray-600 dark:text-gray-300 mb-4">{recipe.description}</p>
                        <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                          <span>⏱️ {recipe.prepTime + recipe.cookTime} min</span>
                          <span>🔥 {recipe.calories} cal</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Recipes;