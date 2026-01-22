import React from 'react';
import { Helmet } from 'react-helmet';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, Flame, Users } from 'lucide-react';
import { recipes } from '@/data/recipes';

const RecipeDetail = () => {
  const { id } = useParams();
  const recipe = recipes.find(r => r.id === id);

  if (!recipe) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">Recipe not found</h2>
          <Link to="/recipes">
            <button className="btn-primary">Back to Recipes</button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{recipe.title} - VegWay Recipes</title>
        <meta name="description" content={recipe.description} />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-green-50 via-lime-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="container mx-auto px-4 py-12">
          <Link to="/recipes">
            <button className="flex items-center gap-2 text-green-500 hover:text-green-600 mb-8 transition-colors">
              <ArrowLeft className="w-5 h-5" /> Back to Recipes
            </button>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="grid lg:grid-cols-2 gap-12 mb-12">
              <div>
                <img className="w-full h-96 object-cover rounded-3xl shadow-2xl" alt={recipe.title} src="https://images.unsplash.com/photo-1676436293942-99438c6058be" />
              </div>

              <div>
                <span className="text-green-500 font-semibold text-lg">{recipe.category}</span>
                <h1 className="text-4xl lg:text-5xl font-bold mt-2 mb-6">{recipe.title}</h1>
                <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">{recipe.description}</p>

                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="glass rounded-xl p-4 flex items-center gap-3">
                    <Clock className="w-6 h-6 text-green-500" />
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Prep Time</p>
                      <p className="font-semibold">{recipe.prepTime} min</p>
                    </div>
                  </div>
                  <div className="glass rounded-xl p-4 flex items-center gap-3">
                    <Clock className="w-6 h-6 text-green-500" />
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Cook Time</p>
                      <p className="font-semibold">{recipe.cookTime} min</p>
                    </div>
                  </div>
                  <div className="glass rounded-xl p-4 flex items-center gap-3">
                    <Flame className="w-6 h-6 text-green-500" />
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Calories</p>
                      <p className="font-semibold">{recipe.calories}</p>
                    </div>
                  </div>
                  <div className="glass rounded-xl p-4 flex items-center gap-3">
                    <Users className="w-6 h-6 text-green-500" />
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Servings</p>
                      <p className="font-semibold">{recipe.servings}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
              <div className="glass rounded-2xl p-8">
                <h2 className="text-3xl font-bold mb-6">Ingredients</h2>
                <ul className="space-y-3">
                  {recipe.ingredients.map((ingredient, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="text-green-500 mt-1">✓</span>
                      <span className="text-gray-700 dark:text-gray-300">{ingredient}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="glass rounded-2xl p-8">
                <h2 className="text-3xl font-bold mb-6">Instructions</h2>
                <ol className="space-y-4">
                  {recipe.instructions.map((instruction, index) => (
                    <li key={index} className="flex gap-4">
                      <span className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-green-500 to-lime-500 text-white rounded-full flex items-center justify-center font-semibold">
                        {index + 1}
                      </span>
                      <p className="text-gray-700 dark:text-gray-300 pt-1">{instruction}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default RecipeDetail;