import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaPalette, FaServer, FaDatabase, FaTools, FaBrain } from 'react-icons/fa';
import AnimatedSection from '../components/AnimatedSection';
import api from '../api';

const categoryIcons = {
  'Languages': <FaCode />,
  'Frontend': <FaPalette />,
  'Backend & APIs': <FaServer />,
  'Databases': <FaDatabase />,
  'Tools': <FaTools />,
  'Concepts': <FaBrain />,
};

const categoryColors = {
  'Languages': 'from-blue-400 to-cyan-400',
  'Frontend': 'from-purple-400 to-pink-400',
  'Backend & APIs': 'from-green-400 to-emerald-400',
  'Databases': 'from-orange-400 to-amber-400',
  'Tools': 'from-rose-400 to-red-400',
  'Concepts': 'from-indigo-400 to-violet-400',
};

const fallbackData = [
  { category: 'Languages', items: ['Java', 'JavaScript', 'SQL', 'HTML5', 'CSS3', 'Python'] },
  { category: 'Frontend', items: ['React.js', 'Tailwind CSS'] },
  { category: 'Backend & APIs', items: ['Node.js', 'GraphQL', 'REST APIs', 'JDBC'] },
  { category: 'Databases', items: ['MySQL', 'PostgreSQL'] },
  { category: 'Tools', items: ['Git', 'GitHub', 'Postman', 'VS Code', 'MySQL Workbench'] },
  { category: 'Concepts', items: ['OOP', 'DSA', 'DBMS', 'Operating Systems', 'SDLC', 'Agile'] },
];

export default function Skills() {
  const [skills, setSkills] = useState(fallbackData);

  useEffect(() => {
    api.get('/skills').then(res => {
      if (res.data.length) setSkills(res.data);
    }).catch(() => {});
  }, []);

  return (
    <AnimatedSection id="skills">
      <h2 className="numbered-heading">Skills & Technologies</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {skills.map((skill, i) => {
          const gradient = categoryColors[skill.category] || 'from-purple-400 to-cyan-400';
          const icon = categoryIcons[skill.category] || <FaCode />;

          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30, rotateX: 10 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{ y: -5, scale: 1.01 }}
              className="group relative"
            >
              {/* Hover glow */}
              <div className={`absolute -inset-0.5 bg-gradient-to-r ${gradient} rounded-xl blur opacity-0 group-hover:opacity-15 transition-opacity duration-500`} />

              <div className="relative p-6 rounded-xl bg-slate-900/50 border border-slate-800/50
                            group-hover:border-slate-700/80 transition-all duration-300 h-full">
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-2 rounded-lg bg-gradient-to-br ${gradient} bg-opacity-10`}>
                    <span className="text-white text-sm">{icon}</span>
                  </div>
                  <h3 className={`font-mono text-sm uppercase tracking-wider bg-gradient-to-r ${gradient} bg-clip-text text-transparent font-medium`}>
                    {skill.category}
                  </h3>
                </div>

                {/* Skills */}
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item, j) => (
                    <motion.span
                      key={j}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05 + j * 0.04 }}
                      whileHover={{ scale: 1.08, y: -2 }}
                      className="px-3 py-1.5 text-xs font-mono text-slate-300 bg-slate-800/60
                               border border-slate-700/40 rounded-md
                               hover:border-purple-500/40 hover:text-white hover:bg-purple-500/10
                               transition-all duration-200 cursor-default"
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </AnimatedSection>
  );
}
