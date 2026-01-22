import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { blogPosts } from '@/data/blogPosts';

const Nutrition = () => {
  return (
    <>
      <Helmet>
        <title>Nutrition & Health - VegWay</title>
        <meta name="description" content="Learn about plant-based nutrition, fitness, supplements, and longevity science." />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-green-50 via-lime-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <section className="py-20">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h1 className="text-5xl lg:text-6xl font-bold mb-6">
                Nutrition & <span className="gradient-text">Health</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                Science-backed insights on plant-based nutrition, fitness, supplements, and living longer.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Link to={`/nutrition/${post.id}`}>
                    <div className="glass rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 hover:scale-105">
                      <img className="w-full h-64 object-cover" alt={post.title} src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
                      <div className="p-6">
                        <span className="text-sm text-green-500 font-semibold">{post.category}</span>
                        <h2 className="text-2xl font-bold mt-2 mb-3">{post.title}</h2>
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
          </div>
        </section>
      </div>
    </>
  );
};

export default Nutrition;