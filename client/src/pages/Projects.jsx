import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaFolder } from 'react-icons/fa';
import AnimatedSection from '../components/AnimatedSection';
import api from '../api';

const fallbackData = [
  {
    title: 'Secure Authentication & User Management System',
    description: 'Built role-based login with password encryption, session management, and access permissions. REST-style endpoints with input validation. JDBC with MySQL for data management.',
    tech: ['Java', 'JDBC', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    githubUrl: 'https://github.com/Mythri10909',
  },
  {
    title: 'Task & Attendance Tracking System (HRMS)',
    description: 'Attendance logging, approval flows, and admin dashboards for employee activity tracking. Real-world business workflows and management reporting.',
    tech: ['Java', 'SQL', 'JDBC'],
    githubUrl: 'https://github.com/Mythri10909',
  },
  {
    title: 'Portfolio Website',
    description: 'Modern animated portfolio with React, Three.js, Tailwind CSS, Node.js backend, and PostgreSQL. Features admin dashboard, contact form, and 3D particle effects.',
    tech: ['React', 'Node.js', 'PostgreSQL', 'Three.js', 'Tailwind'],
    githubUrl: 'https://github.com/Mythri10909',
  },
];

export default function Projects() {
  const [projects, setProjects] = useState(fallbackData);

  useEffect(() => {
    api.get('/projects').then(res => {
      if (res.data.length) setProjects(res.data);
    }).catch(() => {});
  }, []);

  return (
    <AnimatedSection id="projects">
      <h2 className="numbered-heading">Projects</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12, duration: 0.5 }}
            whileHover={{ y: -10 }}
            className="group relative"
          >
            {/* Glow effect on hover */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative p-7 rounded-xl bg-slate-900/60 border border-slate-800/50
                          group-hover:border-purple-500/30 transition-all duration-300
                          flex flex-col h-full backdrop-blur-sm">
              {/* Header */}
              <div className="flex items-center justify-between mb-5">
                <motion.div
                  whileHover={{ rotate: -10 }}
                  className="p-3 rounded-lg bg-purple-500/10 border border-purple-500/20"
                >
                  <FaFolder className="text-purple-400 text-xl" />
                </motion.div>
                <div className="flex gap-3">
                  {project.githubUrl && (
                    <motion.a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      whileHover={{ y: -2, scale: 1.1 }}
                      className="text-slate-400 hover:text-purple-300 transition-colors p-1.5"
                    >
                      <FaGithub className="text-lg" />
                    </motion.a>
                  )}
                  {project.liveUrl && (
                    <motion.a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      whileHover={{ y: -2, scale: 1.1 }}
                      className="text-slate-400 hover:text-cyan-300 transition-colors p-1.5"
                    >
                      <FaExternalLinkAlt className="text-base" />
                    </motion.a>
                  )}
                </div>
              </div>

              {/* Title */}
              <h3 className="text-lg font-semibold text-white group-hover:text-purple-200 transition-colors mb-3 leading-snug">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-slate-400 text-sm flex-1 leading-relaxed">
                {project.description}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-slate-800/50">
                {project.tech.map((t, j) => (
                  <motion.span
                    key={t}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: j * 0.05 + 0.3 }}
                    className="text-xs font-mono text-slate-500 group-hover:text-purple-300/70 transition-colors"
                  >
                    {t}{j < project.tech.length - 1 && <span className="ml-2 text-slate-700">|</span>}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </AnimatedSection>
  );
}
