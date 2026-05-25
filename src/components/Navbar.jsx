import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Hobbies', href: '#hobbies' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const { isDark, setIsDark } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? isDark
            ? 'glass-dark shadow-lg shadow-purple-900/20'
            : 'glass shadow-lg shadow-purple-200/40'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <motion.a
          href="#home"
          whileHover={{ scale: 1.05 }}
          className="text-xl font-bold text-gradient"
        >
          Sibhat ✨
        </motion.a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <motion.a
              key={link.label}
              href={link.href}
              whileHover={{ y: -2 }}
              className={`text-sm font-medium transition-colors duration-200 ${
                isDark
                  ? 'text-purple-200 hover:text-pink-300'
                  : 'text-purple-700 hover:text-pink-500'
              }`}
            >
              {link.label}
            </motion.a>
          ))}

          {/* Dark Mode Toggle */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsDark(!isDark)}
            className={`w-10 h-10 rounded-full flex items-center justify-center text-lg transition-all duration-300 ${
              isDark
                ? 'bg-purple-800/50 text-yellow-300 hover:bg-purple-700/60'
                : 'bg-purple-100 text-purple-600 hover:bg-purple-200'
            }`}
          >
            {isDark ? '☀️' : '🌙'}
          </motion.button>
        </div>

        {/* Mobile: toggle + hamburger */}
        <div className="flex md:hidden items-center gap-3">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsDark(!isDark)}
            className={`w-9 h-9 rounded-full flex items-center justify-center text-base ${
              isDark ? 'bg-purple-800/50 text-yellow-300' : 'bg-purple-100 text-purple-600'
            }`}
          >
            {isDark ? '☀️' : '🌙'}
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setMenuOpen(!menuOpen)}
            className={`w-9 h-9 rounded-full flex flex-col items-center justify-center gap-1.5 ${
              isDark ? 'text-purple-200' : 'text-purple-700'
            }`}
          >
            <span className={`block w-5 h-0.5 rounded transition-all duration-300 ${isDark ? 'bg-purple-200' : 'bg-purple-700'} ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-5 h-0.5 rounded transition-all duration-300 ${isDark ? 'bg-purple-200' : 'bg-purple-700'} ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-5 h-0.5 rounded transition-all duration-300 ${isDark ? 'bg-purple-200' : 'bg-purple-700'} ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className={`md:hidden overflow-hidden ${isDark ? 'glass-dark' : 'glass'}`}
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`text-sm font-medium py-1 transition-colors ${
                    isDark ? 'text-purple-200 hover:text-pink-300' : 'text-purple-700 hover:text-pink-500'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
