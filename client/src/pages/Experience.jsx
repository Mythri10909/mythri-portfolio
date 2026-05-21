import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedSection from '../components/AnimatedSection';
import api from '../api';

const fallbackData = [
  {
    company: 'Emmes Group', role: 'Software Development Intern',
    period: 'Feb 2025 - Present', location: 'Remote',
    logo: '/images/Emmes.png',
    points: [
      'Developing a clinical site management web application to centralize study, site, and investigator data.',
      'Built a scalable frontend using React.js and Tailwind CSS, improving UI consistency.',
      'Designed and integrated GraphQL APIs with Node.js for efficient data querying.',
      'Managed structured clinical data using SQL databases with optimized queries.',
      'Collaborated with cross-functional interns via Git workflows.',
    ],
    skills: ['React.js', 'Tailwind CSS', 'Node.js', 'GraphQL', 'SQL', 'Git'],
  },
  {
    company: 'Eversana', role: 'Java Full Stack Intern',
    period: 'Aug 2024 - Jan 2025', location: '',
    logo: '/images/Eversana.png',
    points: [
      'Built backend modules and integrated REST APIs with relational databases using Java and SQL.',
      'Participated in code reviews and adopted best practices from senior engineers.',
      'Contributed to testing, debugging, and improving application stability.',
      'Collaborated with engineering teams from requirement gathering through to deployment.',
    ],
    skills: ['Java', 'SQL', 'REST APIs', 'Git'],
  },
];

export default function Experience() {
  const [experiences, setExperiences] = useState(fallbackData);
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    api.get('/experience').then(res => {
      if (res.data.length) setExperiences(res.data);
    }).catch(() => {});
  }, []);

  const active = experiences[activeTab];

  return (
    <AnimatedSection id="experience">
      <h2 className="numbered-heading">Experience</h2>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Tab Selector */}
        <div className="flex md:flex-col overflow-x-auto md:overflow-visible md:min-w-[200px]">
          {experiences.map((exp, i) => (
            <motion.button
              key={i}
              onClick={() => setActiveTab(i)}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
              className={`relative flex items-center gap-3 px-4 py-4 text-left transition-all duration-300 rounded-lg
                ${activeTab === i
                  ? 'bg-purple-500/10 border border-purple-500/20'
                  : 'border border-transparent hover:bg-slate-800/30'}`}
            >
              {/* Company Logo */}
              <div className={`w-10 h-10 rounded-lg overflow-hidden flex-shrink-0 bg-white/5 p-1 border
                ${activeTab === i ? 'border-purple-500/30' : 'border-slate-700/50'}`}>
                <img
                  src={exp.logo || (fallbackData[i] && fallbackData[i].logo) || ''}
                  alt={exp.company}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <p className={`text-sm font-mono whitespace-nowrap transition-colors ${
                  activeTab === i ? 'text-purple-300' : 'text-slate-400'
                }`}>
                  {exp.company}
                </p>
                <p className="text-xs text-slate-500 hidden md:block">{exp.period}</p>
              </div>
              {/* Active indicator */}
              {activeTab === i && (
                <motion.div
                  layoutId="expActive"
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-8 bg-gradient-to-b from-purple-400 to-cyan-400 rounded-full hidden md:block"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
            </motion.button>
          ))}
        </div>

        {/* Content Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="flex-1 p-6 rounded-xl bg-slate-900/30 border border-slate-800/50"
          >
            {/* Header */}
            <div className="flex items-start gap-4 mb-6">
              <div className="w-14 h-14 rounded-xl overflow-hidden bg-white/5 p-2 border border-slate-700/50 flex-shrink-0 hidden md:flex">
                <img
                  src={active.logo || (fallbackData[activeTab] && fallbackData[activeTab].logo) || ''}
                  alt={active.company}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h3 className="text-xl text-white font-semibold">
                  {active.role}
                </h3>
                <p className="text-purple-300 font-mono text-sm mt-0.5">
                  @ {active.company}
                </p>
                <p className="text-slate-500 font-mono text-xs mt-1">
                  {active.period} {active.location && `  •  ${active.location}`}
                </p>
              </div>
            </div>

            {/* Points */}
            <ul className="space-y-3">
              {active.points.map((point, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="flex gap-3 text-slate-300 text-sm leading-relaxed"
                >
                  <span className="text-purple-400 mt-1.5 text-xs flex-shrink-0">▹</span>
                  <span>{point}</span>
                </motion.li>
              ))}
            </ul>

            {/* Skills */}
            <div className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-slate-800/50">
              {active.skills.map((skill, i) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 + 0.3 }}
                  className="px-3 py-1 text-xs font-mono text-purple-300 bg-purple-500/10 border border-purple-500/20 rounded-full"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </AnimatedSection>
  );
}
