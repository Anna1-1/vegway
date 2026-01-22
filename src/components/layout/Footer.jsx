import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';
import { featureFlags } from '@/config/featureFlags';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-green-50 to-lime-50 dark:from-gray-900 dark:to-gray-800 mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Leaf className="w-8 h-8 text-green-500" />
              <span className="text-2xl font-bold gradient-text">VegWay</span>
            </div>
            <p className="text-gray-600 dark:text-gray-400">
              Living longer, healthier, and more compassionate lives through plant-based nutrition.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-green-500 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-green-500 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-green-500 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-green-500 transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <span className="font-semibold text-lg mb-4 block">Quick Links</span>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-600 dark:text-gray-400 hover:text-green-500 transition-colors">Home</Link></li>
              <li><Link to="/recipes" className="text-gray-600 dark:text-gray-400 hover:text-green-500 transition-colors">Recipes</Link></li>
              <li><Link to="/meal-plans" className="text-gray-600 dark:text-gray-400 hover:text-green-500 transition-colors">Meal Plans</Link></li>
              <li><Link to="/nutrition" className="text-gray-600 dark:text-gray-400 hover:text-green-500 transition-colors">Nutrition</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <span className="font-semibold text-lg mb-4 block">Resources</span>
            <ul className="space-y-2">
              <li><Link to="/shopping-lists" className="text-gray-600 dark:text-gray-400 hover:text-green-500 transition-colors">Shopping Lists</Link></li>
              {/* About Us link is now conditional */}
              {featureFlags.about && <li><Link to="/about" className="text-gray-600 dark:text-gray-400 hover:text-green-500 transition-colors">About Us</Link></li>}
              {/* Contact link is now conditional */}
              {featureFlags.contact && <li><Link to="/contact" className="text-gray-600 dark:text-gray-400 hover:text-green-500 transition-colors">Contact</Link></li>}
              {/* Newsletter link is now conditional */}
              {featureFlags.newsletter && <li><Link to="/newsletter" className="text-gray-600 dark:text-gray-400 hover:text-green-500 transition-colors">Newsletter</Link></li>}
            </ul>
          </div>

          {/* Newsletter Signup - Conditional */}
          {featureFlags.newsletter && (
            <div>
              <span className="font-semibold text-lg mb-4 block">Stay Updated</span>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Get the latest recipes and wellness tips delivered to your inbox.
              </p>
              <Link to="/newsletter">
                <button className="btn-primary w-full">
                  Subscribe Now
                </button>
              </Link>
            </div>
          )}
        </div>

        <div className="border-t border-gray-300 dark:border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-600 dark:text-gray-400">
            © {new Date().getFullYear()} VegWay. All rights reserved. Made with 💚 for a healthier planet.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;