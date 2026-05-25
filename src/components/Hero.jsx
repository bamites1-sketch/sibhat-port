import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

const typingWords = ['Dreamer ✨', 'Creative Student 🎨', 'Future Developer 💻'];

export default function Hero() {
  const { isDark } = useTheme();
  const [wordIndex, setWordIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = typingWords[wordIndex];
    let timeout;

    if (!isDeleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
    } else if (!isDeleting && displayed.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), 45);
    } else if (isDeleting && displayed.length === 0) {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % typingWords.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, wordIndex]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
  };

  return (
    <section
      id="home"
      className={`relative min-h-screen flex items-center justify-center overflow-hidden ${
        isDark ? 'bg-dark-gradient' : 'bg-pastel-gradient'
      }`}
    >
      {/* Decorative blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-purple-300/20 blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-pink-300/20 blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-indigo-300/10 blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center px-6 max-w-4xl mx-auto"
      >
        {/* Badge */}
        <motion.div variants={itemVariants} className="flex justify-center mb-6">
          <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${
            isDark
              ? 'bg-purple-900/50 text-purple-300 border border-purple-700/50'
              : 'bg-white/60 text-purple-600 border border-purple-200'
          }`}>
            🌸 Welcome to my portfolio
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl sm:text-6xl md:text-7xl font-extrabold mb-4 leading-tight"
        >
          <span className="text-gradient">Sibhat</span>
          <br />
          <span className={isDark ? 'text-white' : 'text-gray-800'}>Tesfahun</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={itemVariants}
          className={`text-lg sm:text-xl font-medium mb-6 ${
            isDark ? 'text-purple-300' : 'text-purple-600'
          }`}
        >
          Grade 9 Student · School of Redemption
        </motion.p>

        {/* Typing text */}
        <motion.div
          variants={itemVariants}
          className={`text-xl sm:text-2xl font-semibold mb-10 h-10 flex items-center justify-center gap-2 ${
            isDark ? 'text-pink-300' : 'text-pink-500'
          }`}
        >
          <span>{displayed}</span>
          <span className="animate-pulse text-purple-400">|</span>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.a
            href="#about"
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(192,132,252,0.5)' }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-3.5 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold text-sm shadow-lg shadow-purple-300/40 transition-all duration-300"
          >
            Discover Me ✨
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className={`px-8 py-3.5 rounded-full font-semibold text-sm border-2 transition-all duration-300 ${
              isDark
                ? 'border-purple-500 text-purple-300 hover:bg-purple-900/40'
                : 'border-purple-400 text-purple-600 hover:bg-purple-50'
            }`}
          >
            Get in Touch 💌
          </motion.a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          variants={itemVariants}
          className="mt-16 flex flex-col items-center gap-2"
        >
          <span className={`text-xs ${isDark ? 'text-purple-400' : 'text-purple-400'}`}>Scroll down</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-5 h-8 rounded-full border-2 border-purple-400 flex items-start justify-center pt-1.5"
          >
            <div className="w-1 h-2 rounded-full bg-purple-400" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
