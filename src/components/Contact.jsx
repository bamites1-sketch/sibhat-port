import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

const contacts = [
  {
    icon: '✈️',
    platform: 'Telegram',
    handle: '@TibletsgK',
    description: 'Send me a message on Telegram',
    href: 'https://t.me/TibletsgK',
    color: 'from-blue-400 to-cyan-400',
    hoverShadow: 'hover:shadow-blue-300/40',
    darkHoverShadow: 'hover:shadow-blue-700/40',
    bg: 'bg-blue-50',
    darkBg: 'bg-blue-900/20',
  },
  {
    icon: '📧',
    platform: 'Email',
    handle: 'sibhattesfahun185@gmail.com',
    description: 'Drop me an email anytime',
    href: 'mailto:sibhattesfahun185@gmail.com',
    color: 'from-red-400 to-pink-400',
    hoverShadow: 'hover:shadow-pink-300/40',
    darkHoverShadow: 'hover:shadow-pink-700/40',
    bg: 'bg-red-50',
    darkBg: 'bg-red-900/20',
  },
];

export default function Contact() {
  const { isDark } = useTheme();

  return (
    <section
      id="contact"
      className={`relative py-24 px-6 overflow-hidden ${
        isDark
          ? 'bg-gradient-to-br from-gray-950 via-purple-950 to-gray-950'
          : 'bg-gradient-to-br from-ede9fe via-fdf4ff to-fce7f3'
      }`}
    >
      <div className="absolute top-10 left-10 w-72 h-72 rounded-full bg-purple-400/10 blur-3xl" />
      <div className="absolute bottom-10 right-10 w-72 h-72 rounded-full bg-pink-400/10 blur-3xl" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className={`text-sm font-semibold tracking-widest uppercase ${isDark ? 'text-purple-400' : 'text-purple-500'}`}>
            Let's connect
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold mt-2">
            <span className="text-gradient">Contact Me</span>
          </h2>
          <div className="mt-4 w-16 h-1 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 mx-auto" />
          <p className={`mt-4 text-sm sm:text-base max-w-md mx-auto ${isDark ? 'text-purple-300' : 'text-gray-500'}`}>
            I'd love to hear from you! Whether it's a hello, a collaboration idea, or just a friendly chat — reach out anytime. 💌
          </p>
        </motion.div>

        {/* Contact Cards */}
        <div className="grid sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {contacts.map((contact, i) => (
            <motion.a
              key={contact.platform}
              href={contact.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              whileHover={{ y: -8, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className={`relative rounded-3xl p-8 overflow-hidden transition-all duration-300 shadow-lg hover:shadow-2xl ${
                isDark ? 'glass-dark' : 'glass'
              } ${isDark ? contact.darkHoverShadow : contact.hoverShadow} group`}
            >
              {/* Background glow */}
              <div className={`absolute -top-8 -right-8 w-32 h-32 rounded-full bg-gradient-to-br ${contact.color} opacity-15 blur-2xl group-hover:opacity-30 transition-opacity duration-300`} />

              {/* Icon */}
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-5 ${
                isDark ? contact.darkBg : contact.bg
              }`}>
                {contact.icon}
              </div>

              {/* Platform */}
              <h3 className={`text-xl font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-800'}`}>
                {contact.platform}
              </h3>

              {/* Handle */}
              <p className={`text-sm font-medium mb-2 bg-gradient-to-r ${contact.color} bg-clip-text text-transparent`}>
                {contact.handle}
              </p>

              {/* Description */}
              <p className={`text-sm ${isDark ? 'text-purple-300' : 'text-gray-500'}`}>
                {contact.description}
              </p>

              {/* Arrow */}
              <motion.div
                className={`mt-5 flex items-center gap-2 text-sm font-semibold bg-gradient-to-r ${contact.color} bg-clip-text text-transparent`}
                whileHover={{ x: 4 }}
              >
                <span>Reach out</span>
                <span>→</span>
              </motion.div>
            </motion.a>
          ))}
        </div>

        {/* Availability badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="flex justify-center mt-10"
        >
          <div className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium ${
            isDark ? 'bg-green-900/30 text-green-300 border border-green-700/40' : 'bg-green-50 text-green-600 border border-green-200'
          }`}>
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Available for conversations & collaborations
          </div>
        </motion.div>
      </div>
    </section>
  );
}
