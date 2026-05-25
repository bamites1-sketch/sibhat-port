import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

export default function Footer() {
  const { isDark } = useTheme();

  return (
    <footer className={`relative py-12 px-6 overflow-hidden ${
      isDark
        ? 'bg-gradient-to-b from-gray-950 to-black border-t border-purple-900/30'
        : 'bg-gradient-to-b from-fdf4ff to-white border-t border-purple-100'
    }`}>
      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-2xl font-extrabold text-gradient mb-4"
        >
          Sibhat Tesfahun ✨
        </motion.div>

        {/* Nav links */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap justify-center gap-6 mb-8"
        >
          {['Home', 'About', 'Skills', 'Hobbies', 'Contact'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className={`text-sm font-medium transition-colors duration-200 ${
                isDark ? 'text-purple-400 hover:text-pink-300' : 'text-purple-500 hover:text-pink-500'
              }`}
            >
              {item}
            </a>
          ))}
        </motion.div>

        {/* Motivational Quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className={`max-w-xl mx-auto mb-8 p-6 rounded-3xl ${isDark ? 'glass-dark' : 'glass'}`}
        >
          <p className={`text-base sm:text-lg font-medium italic leading-relaxed ${isDark ? 'text-purple-200' : 'text-gray-600'}`}>
            "She believed she could, so she did. Every line of code, every brushstroke, every page turned — is a step toward the extraordinary."
          </p>
          <p className={`mt-3 text-sm font-semibold text-gradient`}>— For Sibhat 🌸</p>
        </motion.div>

        {/* Divider */}
        <div className={`w-full h-px mb-6 ${isDark ? 'bg-purple-900/40' : 'bg-purple-100'}`} />

        {/* Bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className={`text-xs ${isDark ? 'text-purple-500' : 'text-gray-400'}`}
        >
          <p>Made with 💜 by Sibhat Tesfahun · Grade 9 · School of Redemption</p>
          <p className="mt-1">© {new Date().getFullYear()} All rights reserved.</p>
        </motion.div>
      </div>
    </footer>
  );
}
