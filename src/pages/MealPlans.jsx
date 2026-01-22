import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Download } from 'lucide-react';
import { mealPlans } from '@/data/mealPlans';
import { useToast } from '@/components/ui/use-toast';

const MealPlans = () => {
  const { toast } = useToast();

  const handleDownload = () => {
    toast({
      title: "🚧 Download Feature Coming Soon!",
      description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  return (
    <>
      <Helmet>
        <title>Vegan Meal Plans - VegWay</title>
        <meta name="description" content="Weekly vegan meal plans with delicious recipes and shopping lists to make plant-based eating easy." />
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
                Weekly <span className="gradient-text">Meal Plans</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                Take the guesswork out of meal planning with our carefully crafted weekly vegan meal plans!
              </p>
            </motion.div>

            <div className="space-y-12">
              {mealPlans.map((plan, index) => (
                <motion.div
                  key={plan.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="glass rounded-3xl overflow-hidden"
                >
                  <div className="bg-gradient-to-r from-green-500 to-lime-500 p-8 text-white">
                    <h2 className="text-3xl font-bold mb-2">{plan.title}</h2>
                    <p className="text-lg opacity-90 mb-4">{plan.description}</p>
                    <button 
                      onClick={handleDownload}
                      className="bg-white text-green-600 px-6 py-3 rounded-full font-semibold flex items-center gap-2 hover:shadow-lg transition-all"
                    >
                      <Download className="w-5 h-5" />
                      Download PDF
                    </button>
                  </div>

                  <div className="p-8">
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b-2 border-green-500">
                            <th className="text-left py-4 px-4 font-semibold">Day</th>
                            <th className="text-left py-4 px-4 font-semibold">Breakfast</th>
                            <th className="text-left py-4 px-4 font-semibold">Lunch</th>
                            <th className="text-left py-4 px-4 font-semibold">Dinner</th>
                            <th className="text-left py-4 px-4 font-semibold">Snack</th>
                          </tr>
                        </thead>
                        <tbody>
                          {plan.days.map((day, dayIndex) => (
                            <tr key={dayIndex} className="border-b border-gray-200 dark:border-gray-700 hover:bg-green-50 dark:hover:bg-gray-800 transition-colors">
                              <td className="py-4 px-4 font-semibold text-green-600">{day.day}</td>
                              <td className="py-4 px-4">{day.breakfast}</td>
                              <td className="py-4 px-4">{day.lunch}</td>
                              <td className="py-4 px-4">{day.dinner}</td>
                              <td className="py-4 px-4">{day.snack}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default MealPlans;