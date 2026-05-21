import { motion } from 'framer-motion';
import AnimatedSection from '../components/AnimatedSection';
import { FaCode, FaGraduationCap, FaLaptopCode, FaRocket } from 'react-icons/fa';

const stats = [
  { icon: <FaCode />, value: '300+', label: 'DSA Problems', color: 'from-cyan-400 to-blue-500' },
  { icon: <FaLaptopCode />, value: '3', label: 'Projects Built', color: 'from-purple-400 to-pink-500' },
  { icon: <FaGraduationCap />, value: 'B.E.', label: 'Engineering', color: 'from-pink-400 to-rose-500' },
  { icon: <FaRocket />, value: '100%', label: 'Eager to Learn', color: 'from-amber-400 to-orange-500' },
];

const techStack = [
  'React.js', 'Node.js', 'Java', 'JavaScript', 'PostgreSQL', 'Tailwind CSS',
  'HTML/CSS', 'Express.js', 'REST APIs', 'Git',
];

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <AnimatedSection id="about">
      <h2 className="numbered-heading">About Me</h2>

      <div className="grid md:grid-cols-5 gap-12 items-center">
        {/* Left - Image */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="md:col-span-2 flex justify-center"
        >
          <div className="relative group">
            {/* Background glow */}
            <div className="absolute -inset-4 bg-gradient-to-br from-purple-500/20 to-cyan-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Image */}
            <motion.div
              whileHover={{ scale: 1.02, rotateY: 5 }}
              transition={{ type: 'spring', stiffness: 200 }}
              className="relative w-64 h-72 md:w-72 md:h-80 rounded-2xl overflow-hidden
                        border border-purple-500/20 shadow-2xl"
              style={{ perspective: '1000px' }}
            >
              <img
                src="/images/Photo.png"
                alt="C N Mythri"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1a]/80 via-transparent to-purple-900/10" />
              <div className="absolute inset-0 bg-purple-500/5 group-hover:bg-transparent transition-colors duration-300" />
            </motion.div>

            {/* Decorative border */}
            <motion.div
              className="absolute -inset-1 rounded-2xl border border-purple-500/30 -z-10"
              animate={{ rotate: [0, 1, -1, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            />
            <div className="absolute -bottom-3 -right-3 w-full h-full rounded-2xl border border-cyan-500/20 -z-20" />
          </div>
        </motion.div>

        {/* Right - Content */}
        <motion.div
          className="md:col-span-3 space-y-5"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.p variants={itemVariants} className="text-slate-300 leading-relaxed text-lg">
            I'm a passionate and self-driven fresher who loves building things for the web.
            My journey into development started during my engineering studies, where I discovered
            the joy of turning ideas into{' '}
            <span className="text-purple-300 font-medium">real, working applications</span>.
          </motion.p>

          <motion.p variants={itemVariants} className="text-slate-400 leading-relaxed">
            I've built 3 full-stack projects from scratch, solved 300+ DSA problems, and I'm
            constantly learning new technologies. I'm looking for opportunities where I can
            contribute, grow, and work on{' '}
            <span className="text-cyan-300 font-medium">meaningful projects</span> with a great team.
          </motion.p>

          {/* Tech Stack */}
          <motion.div variants={itemVariants} className="pt-4">
            <p className="text-sm font-mono text-purple-300 mb-3">Technologies I work with:</p>
            <div className="flex flex-wrap gap-2">
              {techStack.map((tech, i) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="px-3 py-1.5 text-xs font-mono rounded-md
                           bg-slate-800/50 border border-slate-700/50 text-slate-300
                           hover:border-purple-500/40 hover:text-purple-200 hover:bg-purple-500/5
                           transition-all duration-200 cursor-default"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            whileHover={{ y: -5, scale: 1.02 }}
            className="relative group p-5 rounded-xl bg-slate-900/50 border border-slate-800/50
                     hover:border-purple-500/30 transition-all duration-300 overflow-hidden"
          >
            {/* Hover glow */}
            <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />

            <div className={`text-2xl mb-2 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
              {stat.icon}
            </div>
            <motion.p
              className="text-2xl md:text-3xl font-bold text-white"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 + 0.3 }}
            >
              {stat.value}
            </motion.p>
            <p className="text-slate-400 text-sm mt-1">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </AnimatedSection>
  );
}
