import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Heart, Leaf, TrendingUp } from 'lucide-react';
import { blogPosts } from '@/data/blogPosts';
import { recipes } from '@/data/recipes';
import { featureFlags } from '@/config/featureFlags';

const Home = () => {
  const latestPosts = blogPosts.slice(0, 3);
  const featuredRecipes = recipes.slice(0, 3);

  return (
    <>
      <Helmet>
        <title>VegWay - Plant-Based Living, Nutrition & Wellness</title>
        <meta name="description" content="Discover delicious vegan recipes, nutrition tips, and wellness advice for a healthier, more compassionate lifestyle." />
      </Helmet>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-green-50 via-lime-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="container mx-auto px-4 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl lg:text-7xl font-bold mb-6">
                Live <span className="gradient-text">Healthier</span>,<br />
                Live <span className="gradient-text">Longer</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
                Welcome to VegWay — your guide to vibrant plant-based living, delicious recipes, and science-backed nutrition for longevity.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/recipes">
                  <button className="btn-primary flex items-center gap-2">
                    Explore Recipes <ArrowRight className="w-5 h-5" />
                  </button>
                </Link>
                {/* Learn More button is now conditional */}
                {featureFlags.about && (
                  <Link to="/about">
                    <button className="btn-secondary">
                      Learn More
                    </button>
                  </Link>
                )}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="animate-float">
                <img className="rounded-3xl shadow-2xl w-full" alt="Vibrant vegan bowl with fresh vegetables" src="https://images.unsplash.com/photo-1631311695255-8dde6bf96cb5" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Plant-Based Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Why <span className="gradient-text">Plant-Based</span>?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Discover the transformative power of plants for your health, the planet, and all living beings.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="glass rounded-2xl p-8 text-center hover:shadow-xl transition-shadow"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-lime-400 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">Better Health</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Lower risk of heart disease, diabetes, and chronic illnesses. Feel energized and vibrant every day.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glass rounded-2xl p-8 text-center hover:shadow-xl transition-shadow"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-lime-400 rounded-full flex items-center justify-center mx-auto mb-6">
                <Leaf className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">Planet Friendly</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Reduce your carbon footprint and help preserve our beautiful planet for future generations.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="glass rounded-2xl p-8 text-center hover:shadow-xl transition-shadow"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-lime-400 rounded-full flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">Longevity</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Science-backed nutrition strategies to help you live a longer, healthier, and more fulfilling life.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Recipes Section */}
      <section className="py-20 bg-gradient-to-br from-green-50 to-lime-50 dark:from-gray-800 dark:to-gray-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Featured <span className="gradient-text">Recipes</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Delicious, nutritious, and easy to make!
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {featuredRecipes.map((recipe, index) => (
              <motion.div
                key={recipe.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Link to={`/recipes/${recipe.id}`}>
                  <div className="glass rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 hover:scale-105">
                    <img className="w-full h-64 object-cover" alt={recipe.title} src="https://images.unsplash.com/photo-1676436293942-99438c6058be" />
                    <div className="p-6">
                      <span className="text-sm text-green-500 font-semibold">{recipe.category}</span>
                      <h3 className="text-2xl font-bold mt-2 mb-3">{recipe.title}</h3>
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

          <div className="text-center mt-12">
            <Link to="/recipes">
              <button className="btn-primary flex items-center gap-2 mx-auto">
                View All Recipes <ArrowRight className="w-5 h-5" />
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Latest Blog Posts Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Latest <span className="gradient-text">Articles</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Nutrition tips, wellness advice, and plant-based insights
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {latestPosts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Link to={`/nutrition/${post.id}`}>
                  <div className="glass rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 hover:scale-105">
                    <img className="w-full h-64 object-cover" alt={post.title} src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
                    <div className="p-6">
                      <span className="text-sm text-green-500 font-semibold">{post.category}</span>
                      <h3 className="text-2xl font-bold mt-2 mb-3">{post.title}</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">{post.excerpt}</p>
                      <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                        <span>{post.author}</span>
                        <span>{post.date}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/nutrition">
              <button className="btn-primary flex items-center gap-2 mx-auto">
                Read More Articles <ArrowRight className="w-5 h-5" />
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section - Conditional */}
      {featureFlags.newsletter && (
        <section className="py-20 bg-gradient-to-r from-green-500 to-lime-500">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
                Ready to Transform Your Life?
              </h2>
              <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                Join thousands of people living healthier, happier lives with plant-based nutrition.
              </p>
              <Link to="/newsletter">
                <button className="bg-white text-green-600 px-8 py-4 rounded-full font-semibold text-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
                  Get Started Today
                </button>
              </Link>
            </motion.div>
          </div>
        </section>
      )}
    </>
  );
};

export default Home;