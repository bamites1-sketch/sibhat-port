import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

const skills = [
  { name: 'HTML', icon: '🌐', level: 75, color: 'from-orange-400 to-red-400', bg: 'bg-orange-100', darkBg: 'bg-orange-900/20' },
  { name: 'CSS', icon: '🎨', level: 65, color: 'from-blue-400 to-cyan-400', bg: 'bg-blue-100', darkBg: 'bg-blue-900/20' },
];

function SkillCard({ skill, index }) {
  const { isDark } = useTheme();

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.6, ease: 'easeOut' }}
      whileHover={{ y: -6, boxShadow: '0 20px 40px rgba(192,132,252,0.2)' }}
      className={`rounded-3xl p-6 transition-all duration-300 ${isDark ? 'glass-dark' : 'glass'} shadow-lg`}
    >
      {/* Icon */}
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-4 ${
        isDark ? skill.darkBg : skill.bg
      }`}>
        {skill.icon}
      </div>

      {/* Name + Percentage */}
      <div className="flex items-center justify-between mb-3">
        <h3 className={`font-bold text-base ${isDark ? 'text-white' : 'text-gray-800'}`}>
          {skill.name}
        </h3>
        <span className={`text-sm font-semibold text-gradient`}>
          {skill.level}%
        </span>
      </div>

      {/* Progress Bar */}
      <div className={`w-full h-2.5 rounded-full overflow-hidden ${isDark ? 'bg-gray-700' : 'bg-gray-200'}`}>
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.08 + 0.3, duration: 1, ease: 'easeOut' }}
          className={`h-full rounded-full bg-gradient-to-r ${skill.color}`}
        />
      </div>

      {/* Level label */}
      <p className={`text-xs mt-2 ${isDark ? 'text-purple-400' : 'text-purple-500'}`}>
        {skill.level >= 90 ? 'Expert' : skill.level >= 70 ? 'Advanced' : skill.level >= 50 ? 'Intermediate' : 'Learning'}
      </p>
    </motion.div>
  );
}

export default function Skills() {
  const { isDark } = useTheme();

  return (
    <section
      id="skills"
      className={`relative py-24 px-6 overflow-hidden ${
        isDark
          ? 'bg-gradient-to-br from-gray-950 via-purple-950 to-gray-950'
          : 'bg-gradient-to-br from-ede9fe via-fdf4ff to-fce7f3'
      }`}
    >
      <div className="absolute top-10 right-10 w-72 h-72 rounded-full bg-purple-400/10 blur-3xl" />
      <div className="absolute bottom-10 left-10 w-72 h-72 rounded-full bg-pink-400/10 blur-3xl" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className={`text-sm font-semibold tracking-widest uppercase ${isDark ? 'text-purple-400' : 'text-purple-500'}`}>
            What I can do
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold mt-2">
            <span className="text-gradient">My Skills</span>
          </h2>
          <div className="mt-4 w-16 h-1 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 mx-auto" />
          <p className={`mt-4 text-sm sm:text-base max-w-md mx-auto ${isDark ? 'text-purple-300' : 'text-gray-500'}`}>
            The web technologies I've been learning and building with — one tag at a time.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-xl mx-auto">
          {skills.map((skill, i) => (
            <SkillCard key={skill.name} skill={skill} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
