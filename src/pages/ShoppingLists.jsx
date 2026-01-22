import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ShoppingCart, Download } from 'lucide-react';
import { shoppingLists } from '@/data/shoppingLists';
import { useToast } from '@/components/ui/use-toast';

const ShoppingLists = () => {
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
        <title>Vegan Shopping Lists - VegWay</title>
        <meta name="description" content="Essential vegan shopping lists for pantry staples, seasonal produce, and transitioning to plant-based eating." />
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
                Shopping <span className="gradient-text">Lists</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                Your essential guide to stocking a healthy, plant-based kitchen!
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {shoppingLists.map((list, index) => (
                <motion.div
                  key={list.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="glass rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300"
                >
                  <div className="bg-gradient-to-r from-green-500 to-lime-500 p-6 text-white">
                    <ShoppingCart className="w-12 h-12 mb-4" />
                    <h2 className="text-2xl font-bold mb-2">{list.title}</h2>
                    <p className="opacity-90">{list.description}</p>
                  </div>

                  <div className="p-6">
                    <ul className="space-y-3 mb-6">
                      {list.items.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-start gap-3">
                          <span className="text-green-500 mt-1">✓</span>
                          <span className="text-gray-700 dark:text-gray-300">{item}</span>
                        </li>
                      ))}
                    </ul>

                    <button 
                      onClick={handleDownload}
                      className="btn-primary w-full flex items-center justify-center gap-2"
                    >
                      <Download className="w-5 h-5" />
                      Download List
                    </button>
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

export default ShoppingLists;