import React from 'react';
import { Helmet } from 'react-helmet';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, User } from 'lucide-react';
import { blogPosts } from '@/data/blogPosts';

const BlogPost = () => {
  const { id } = useParams();
  const post = blogPosts.find(p => p.id === id);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">Article not found</h2>
          <Link to="/nutrition">
            <button className="btn-primary">Back to Articles</button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{post.title} - VegWay</title>
        <meta name="description" content={post.excerpt} />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-green-50 via-lime-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="container mx-auto px-4 py-12">
          <Link to="/nutrition">
            <button className="flex items-center gap-2 text-green-500 hover:text-green-600 mb-8 transition-colors">
              <ArrowLeft className="w-5 h-5" /> Back to Articles
            </button>
          </Link>

          <motion.article
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <span className="text-green-500 font-semibold text-lg">{post.category}</span>
            <h1 className="text-4xl lg:text-5xl font-bold mt-2 mb-6">{post.title}</h1>
            
            <div className="flex items-center gap-6 mb-8 text-gray-600 dark:text-gray-400">
              <div className="flex items-center gap-2">
                <User className="w-5 h-5" />
                <span>{post.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                <span>{post.date}</span>
              </div>
            </div>

            <img className="w-full h-96 object-cover rounded-3xl shadow-2xl mb-12" alt={post.title} src="https://images.unsplash.com/photo-1595872018818-97555653a011" />

            <div className="prose prose-lg dark:prose-invert max-w-none">
              {post.content.map((paragraph, index) => (
                <p key={index} className="mb-6 text-gray-700 dark:text-gray-300 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </motion.article>
        </div>
      </div>
    </>
  );
};

export default BlogPost;