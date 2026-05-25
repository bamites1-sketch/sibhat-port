import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

const facts = [
  { icon: '🏫', label: 'School', value: 'School of Redemption' },
  { icon: '📚', label: 'Grade', value: 'Grade 9' },
  { icon: '🌍', label: 'Location', value: 'Addis Ababa, Jemo 1' },
  { icon: '💡', label: 'Passion', value: 'Tech & Art' },
];

const goals = [
  { icon: '💻', text: 'Become a full-stack developer' },
  { icon: '🎨', text: 'Master digital design & art' },
  { icon: '📖', text: 'Read 50 books a year' },
  { icon: '🌟', text: 'Inspire other young girls in tech' },
];

export default function About() {
  const { isDark } = useTheme();

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1, duration: 0.6, ease: 'easeOut' },
    }),
  };

  return (
    <section
      id="about"
      className={`relative py-24 px-6 overflow-hidden ${
        isDark ? 'bg-dark-gradient' : 'bg-gradient-to-br from-fdf4ff via-fce7f3 to-ede9fe'
      }`}
    >
      {/* Decorative blob */}
      <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-pink-300/10 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-purple-300/10 blur-3xl" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className={`text-sm font-semibold tracking-widest uppercase ${isDark ? 'text-purple-400' : 'text-purple-500'}`}>
            Get to know me
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold mt-2">
            <span className="text-gradient">About Me</span>
          </h2>
          <div className="mt-4 w-16 h-1 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 mx-auto" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Avatar + Facts */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col items-center gap-8"
          >
            {/* Avatar */}
            <div className="relative">
              <div className="w-52 h-52 rounded-full bg-gradient-to-br from-purple-400 via-pink-400 to-orange-300 p-1 shadow-2xl shadow-purple-300/40">
                <div className={`w-full h-full rounded-full flex items-center justify-center text-8xl ${isDark ? 'bg-gray-900' : 'bg-white'}`}>
                  👧🏽
                </div>
              </div>
              {/* Floating badges */}
              <motion.div
                animate={{ y: [-4, 4, -4] }}
                transition={{ repeat: Infinity, duration: 3 }}
                className="absolute -top-2 -right-2 w-12 h-12 rounded-full bg-gradient-to-br from-yellow-300 to-orange-400 flex items-center justify-center text-xl shadow-lg"
              >
                ✨
              </motion.div>
              <motion.div
                animate={{ y: [4, -4, 4] }}
                transition={{ repeat: Infinity, duration: 3.5 }}
                className="absolute -bottom-2 -left-2 w-12 h-12 rounded-full bg-gradient-to-br from-pink-400 to-purple-500 flex items-center justify-center text-xl shadow-lg"
              >
                💜
              </motion.div>
            </div>

            {/* Quick Facts */}
            <div className="grid grid-cols-2 gap-3 w-full max-w-sm">
              {facts.map((fact, i) => (
                <motion.div
                  key={fact.label}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className={`rounded-2xl p-4 text-center card-hover ${
                    isDark ? 'glass-dark' : 'glass'
                  }`}
                >
                  <div className="text-2xl mb-1">{fact.icon}</div>
                  <div className={`text-xs font-medium ${isDark ? 'text-purple-400' : 'text-purple-500'}`}>{fact.label}</div>
                  <div className={`text-sm font-bold mt-0.5 ${isDark ? 'text-white' : 'text-gray-800'}`}>{fact.value}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Bio + Goals */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-6"
          >
            {/* Bio Card */}
            <div className={`rounded-3xl p-7 ${isDark ? 'glass-dark' : 'glass'} shadow-xl`}>
              <h3 className={`text-xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-800'}`}>
                Hi, I'm Sibhat! 👋
              </h3>
              <p className={`leading-relaxed text-sm sm:text-base ${isDark ? 'text-purple-200' : 'text-gray-600'}`}>
                I'm a passionate and curious Grade 9 student at the School of Redemption. I believe that creativity and technology go hand in hand — and I'm on a journey to master both.
              </p>
              <p className={`leading-relaxed text-sm sm:text-base mt-3 ${isDark ? 'text-purple-200' : 'text-gray-600'}`}>
                Whether I'm sketching in my notebook, writing lines of code, or getting lost in a good book, I pour my heart into everything I do. I'm friendly, imaginative, and always eager to learn something new every single day.
              </p>
              <p className={`leading-relaxed text-sm sm:text-base mt-3 ${isDark ? 'text-purple-200' : 'text-gray-600'}`}>
                My dream is to become a developer who builds beautiful, meaningful things — and to inspire other young girls to believe that they belong in tech too. 🌸
              </p>
            </div>

            {/* Goals */}
            <div className={`rounded-3xl p-7 ${isDark ? 'glass-dark' : 'glass'} shadow-xl`}>
              <h3 className={`text-xl font-bold mb-5 ${isDark ? 'text-white' : 'text-gray-800'}`}>
                My Dreams & Goals 🌟
              </h3>
              <div className="flex flex-col gap-3">
                {goals.map((goal, i) => (
                  <motion.div
                    key={i}
                    custom={i}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className={`flex items-center gap-3 p-3 rounded-2xl ${
                      isDark ? 'bg-purple-900/30' : 'bg-white/50'
                    }`}
                  >
                    <span className="text-xl">{goal.icon}</span>
                    <span className={`text-sm font-medium ${isDark ? 'text-purple-200' : 'text-gray-700'}`}>
                      {goal.text}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
