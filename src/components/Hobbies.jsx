import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

const hobbies = [
  {
    icon: '📚',
    title: 'Reading',
    description: 'Getting lost in stories and worlds beyond imagination. Books are my best friends.',
    color: 'from-amber-400 to-orange-400',
    lightBg: 'from-amber-50 to-orange-50',
    darkBg: 'from-amber-900/20 to-orange-900/20',
    tag: 'Favorite',
  },
  {
    icon: '🎵',
    title: 'Music',
    description: 'Music is the language of my soul. I love listening to all genres that move me.',
    color: 'from-pink-400 to-rose-400',
    lightBg: 'from-pink-50 to-rose-50',
    darkBg: 'from-pink-900/20 to-rose-900/20',
    tag: 'Daily',
  },
  {
    icon: '🖌️',
    title: 'Drawing',
    description: 'Bringing ideas to life on paper. Art is how I express what words can\'t say.',
    color: 'from-purple-400 to-violet-400',
    lightBg: 'from-purple-50 to-violet-50',
    darkBg: 'from-purple-900/20 to-violet-900/20',
    tag: 'Passion',
  },
  {
    icon: '📷',
    title: 'Photography',
    description: 'Capturing beautiful moments and finding art in everyday life around me.',
    color: 'from-cyan-400 to-blue-400',
    lightBg: 'from-cyan-50 to-blue-50',
    darkBg: 'from-cyan-900/20 to-blue-900/20',
    tag: 'Creative',
  },
  {
    icon: '💻',
    title: 'Coding',
    description: 'Building things from scratch with code. Every bug fixed is a small victory!',
    color: 'from-green-400 to-teal-400',
    lightBg: 'from-green-50 to-teal-50',
    darkBg: 'from-green-900/20 to-teal-900/20',
    tag: 'Learning',
  },
  {
    icon: '✈️',
    title: 'Traveling',
    description: 'Dreaming of exploring new places, cultures, and making memories worldwide.',
    color: 'from-indigo-400 to-purple-400',
    lightBg: 'from-indigo-50 to-purple-50',
    darkBg: 'from-indigo-900/20 to-purple-900/20',
    tag: 'Dream',
  },
];

function HobbyCard({ hobby, index }) {
  const { isDark } = useTheme();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5, ease: 'easeOut' }}
      whileHover={{ y: -8, scale: 1.02 }}
      className={`relative rounded-3xl p-6 overflow-hidden cursor-default transition-all duration-300 shadow-lg ${
        isDark ? 'glass-dark' : 'glass'
      }`}
    >
      {/* Background gradient blob */}
      <div className={`absolute -top-6 -right-6 w-24 h-24 rounded-full bg-gradient-to-br ${hobby.color} opacity-20 blur-xl`} />

      {/* Tag */}
      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4 bg-gradient-to-r ${hobby.color} text-white`}>
        {hobby.tag}
      </span>

      {/* Icon */}
      <div className="text-5xl mb-4">{hobby.icon}</div>

      {/* Title */}
      <h3 className={`text-lg font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-800'}`}>
        {hobby.title}
      </h3>

      {/* Description */}
      <p className={`text-sm leading-relaxed ${isDark ? 'text-purple-300' : 'text-gray-500'}`}>
        {hobby.description}
      </p>

      {/* Bottom accent line */}
      <div className={`mt-5 h-1 w-12 rounded-full bg-gradient-to-r ${hobby.color}`} />
    </motion.div>
  );
}

export default function Hobbies() {
  const { isDark } = useTheme();

  return (
    <section
      id="hobbies"
      className={`relative py-24 px-6 overflow-hidden ${
        isDark
          ? 'bg-gradient-to-br from-purple-950 via-gray-950 to-indigo-950'
          : 'bg-gradient-to-br from-fce7f3 via-ede9fe to-e0f2fe'
      }`}
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-pink-300/10 blur-3xl" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className={`text-sm font-semibold tracking-widest uppercase ${isDark ? 'text-pink-400' : 'text-pink-500'}`}>
            Things I love
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold mt-2">
            <span className="text-gradient">My Hobbies</span>
          </h2>
          <div className="mt-4 w-16 h-1 rounded-full bg-gradient-to-r from-pink-400 to-purple-400 mx-auto" />
          <p className={`mt-4 text-sm sm:text-base max-w-md mx-auto ${isDark ? 'text-purple-300' : 'text-gray-500'}`}>
            These are the things that make my heart happy and keep me inspired every day.
          </p>
        </motion.div>

        {/* Hobbies Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {hobbies.map((hobby, i) => (
            <HobbyCard key={hobby.title} hobby={hobby} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
