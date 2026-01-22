import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Heart, Leaf, TrendingUp, Users } from 'lucide-react';

const About = () => {
  return (
    <>
      <Helmet>
        <title>About VegWay - Our Mission & Philosophy</title>
        <meta name="description" content="Learn about VegWay's mission to help people live healthier, longer lives through plant-based nutrition and sustainable living." />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-green-50 via-lime-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <section className="py-20">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h1 className="text-5xl lg:text-6xl font-bold mb-6">
                About <span className="gradient-text">VegWay</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                Empowering people to live healthier, longer, and more compassionate lives through the power of plants.
              </p>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <img className="rounded-3xl shadow-2xl w-full" alt="Fresh vegetables and healthy plant-based food" src="https://images.unsplash.com/photo-1591162450726-bccebcc613da" />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <h2 className="text-4xl font-bold mb-6">Our Story</h2>
                <p className="text-lg text-gray-600 dark:text-gray-300 mb-4">
                  VegWay was born from a simple belief: that what we eat has the power to transform our health, our planet, and our future.
                </p>
                <p className="text-lg text-gray-600 dark:text-gray-300 mb-4">
                  We started this journey to make plant-based living accessible, delicious, and inspiring for everyone—whether you're a lifelong vegan or just curious about adding more plants to your plate.
                </p>
                <p className="text-lg text-gray-600 dark:text-gray-300">
                  Through science-backed nutrition advice, mouthwatering recipes, and a supportive community, we're here to guide you every step of the way toward a healthier, more vibrant life.
                </p>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-20"
            >
              <h2 className="text-4xl font-bold text-center mb-12">Our Mission</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="glass rounded-2xl p-8 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-lime-400 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Heart className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Health First</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Promote optimal health through nutrient-dense, whole-food plant-based nutrition.
                  </p>
                </div>

                <div className="glass rounded-2xl p-8 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-lime-400 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Leaf className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Sustainability</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Protect our planet by reducing environmental impact through conscious food choices.
                  </p>
                </div>

                <div className="glass rounded-2xl p-8 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-lime-400 rounded-full flex items-center justify-center mx-auto mb-6">
                    <TrendingUp className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Longevity</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Share evidence-based strategies for living a longer, healthier, more fulfilling life.
                  </p>
                </div>

                <div className="glass rounded-2xl p-8 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-lime-400 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Users className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Community</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Build a supportive community of like-minded individuals on the plant-based journey.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass rounded-3xl p-12 text-center"
            >
              <h2 className="text-4xl font-bold mb-6">Our Philosophy</h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto mb-8">
                We believe that plant-based living isn't about perfection—it's about progress. Every plant-forward meal is a step toward better health, a healthier planet, and a more compassionate world.
              </p>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto">
                Whether you're vegan, vegetarian, or simply plant-curious, VegWay is here to inspire, educate, and support you on your unique journey to wellness.
              </p>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default About;