import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Mail, CheckCircle } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const Newsletter = () => {
  const { toast } = useToast();
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast({
        title: "Invalid Email",
        description: "Please enter a valid email address.",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Welcome to VegWay! 🎉",
      description: "You're now subscribed to our newsletter. Get ready for amazing recipes and wellness tips!",
    });

    setEmail('');
  };

  return (
    <>
      <Helmet>
        <title>Newsletter - VegWay</title>
        <meta name="description" content="Subscribe to VegWay's newsletter for weekly recipes, nutrition tips, and plant-based inspiration." />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-green-50 via-lime-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center mb-12"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-lime-400 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Mail className="w-10 h-10 text-white" />
                </div>
                <h1 className="text-5xl lg:text-6xl font-bold mb-6">
                  Join Our <span className="gradient-text">Newsletter</span>
                </h1>
                <p className="text-xl text-gray-600 dark:text-gray-300">
                  Get weekly plant-based recipes, nutrition tips, and wellness inspiration delivered straight to your inbox!
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="glass rounded-3xl p-8 md:p-12 mb-12"
              >
                <form onSubmit={handleSubmit} className="max-w-md mx-auto">
                  <div className="mb-6">
                    <label htmlFor="email" className="block text-sm font-semibold mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 focus:border-green-500 focus:outline-none transition-colors"
                      required
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full">
                    Subscribe Now
                  </button>

                  <p className="text-sm text-gray-500 dark:text-gray-400 text-center mt-4">
                    We respect your privacy. Unsubscribe anytime.
                  </p>
                </form>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <h2 className="text-3xl font-bold text-center mb-8">What You'll Get</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="glass rounded-2xl p-6 flex items-start gap-4">
                    <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold text-lg mb-2">Weekly Recipes</h3>
                      <p className="text-gray-600 dark:text-gray-300">
                        Delicious, easy-to-make plant-based recipes delivered every week.
                      </p>
                    </div>
                  </div>

                  <div className="glass rounded-2xl p-6 flex items-start gap-4">
                    <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold text-lg mb-2">Nutrition Tips</h3>
                      <p className="text-gray-600 dark:text-gray-300">
                        Science-backed advice on plant-based nutrition and wellness.
                      </p>
                    </div>
                  </div>

                  <div className="glass rounded-2xl p-6 flex items-start gap-4">
                    <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold text-lg mb-2">Meal Plans</h3>
                      <p className="text-gray-600 dark:text-gray-300">
                        Exclusive meal plans to simplify your plant-based journey.
                      </p>
                    </div>
                  </div>

                  <div className="glass rounded-2xl p-6 flex items-start gap-4">
                    <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold text-lg mb-2">Special Offers</h3>
                      <p className="text-gray-600 dark:text-gray-300">
                        Early access to new content and subscriber-only perks.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Newsletter;