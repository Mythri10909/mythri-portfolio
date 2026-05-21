import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaExternalLinkAlt } from 'react-icons/fa';
import AnimatedSection from '../components/AnimatedSection';
import api from '../api';

const fallbackData = [
  { title: 'Agile Fundamentals', description: 'Scrum, sprints, and iterative delivery', link: '#', emoji: '\u{1F680}' },
  { title: 'Business Email Writing', description: 'Professional written communication', link: '#', emoji: '\u{2709}\u{FE0F}' },
  { title: 'HTML & CSS', description: 'Frontend fundamentals and styling', link: '#', emoji: '\u{1F3A8}' },
];

const emojiMap = {
  'agile': '\u{1F680}',
  'scrum': '\u{1F680}',
  'email': '\u{2709}\u{FE0F}',
  'writing': '\u{270D}\u{FE0F}',
  'html': '\u{1F3A8}',
  'css': '\u{1F3A8}',
  'javascript': '\u{26A1}',
  'java': '\u{2615}',
  'python': '\u{1F40D}',
  'react': '\u{269B}\u{FE0F}',
  'node': '\u{1F4E6}',
  'database': '\u{1F5C4}\u{FE0F}',
  'sql': '\u{1F5C4}\u{FE0F}',
  'cloud': '\u{2601}\u{FE0F}',
  'aws': '\u{2601}\u{FE0F}',
  'security': '\u{1F512}',
  'git': '\u{1F500}',
  'api': '\u{1F517}',
  'machine': '\u{1F916}',
  'ai': '\u{1F916}',
  'data': '\u{1F4CA}',
  'network': '\u{1F310}',
  'linux': '\u{1F427}',
  'docker': '\u{1F433}',
  'design': '\u{1F58C}\u{FE0F}',
  'communication': '\u{1F4AC}',
  'leadership': '\u{1F451}',
  'problem': '\u{1F9E9}',
  'algorithm': '\u{1F9E0}',
  'dsa': '\u{1F9E0}',
  'web': '\u{1F310}',
  'mobile': '\u{1F4F1}',
  'testing': '\u{1F9EA}',
  'devops': '\u{267E}\u{FE0F}',
  'fullstack': '\u{1F4BB}',
  'frontend': '\u{1F5A5}\u{FE0F}',
  'backend': '\u{2699}\u{FE0F}',
};

function getEmoji(title) {
  const lower = title.toLowerCase();
  for (const [key, emoji] of Object.entries(emojiMap)) {
    if (lower.includes(key)) return emoji;
  }
  return '\u{1F4DC}';
}

export default function Certifications() {
  const [certs, setCerts] = useState(fallbackData);

  useEffect(() => {
    api.get('/certifications').then(res => {
      if (res.data.length) setCerts(res.data);
    }).catch(() => {});
  }, []);

  return (
    <AnimatedSection id="certifications">
      <h2 className="numbered-heading">Certifications</h2>
      <div className="grid md:grid-cols-3 gap-5">
        {certs.map((cert, i) => {
          const emoji = cert.emoji || getEmoji(cert.title);
          return (
            <motion.a
              key={i}
              href={cert.link}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative block"
            >
              {/* Hover glow */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative p-6 rounded-xl bg-slate-900/50 border border-slate-800/50
                            group-hover:border-purple-500/30 transition-all duration-300 h-full
                            flex flex-col">
                {/* Header with emoji and link */}
                <div className="flex items-center justify-between mb-4">
                  <motion.span
                    className="text-3xl"
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    {emoji}
                  </motion.span>
                  <FaExternalLinkAlt className="text-slate-600 group-hover:text-purple-400 transition-colors text-xs" />
                </div>

                {/* Title */}
                <h3 className="text-white font-semibold group-hover:text-purple-200 transition-colors mb-2">
                  {cert.title}
                </h3>

                {/* Description */}
                <p className="text-slate-400 text-sm flex-1">{cert.description}</p>

                {/* Bottom accent line */}
                <div className="mt-4 pt-3 border-t border-slate-800/50">
                  <div className="h-0.5 w-0 group-hover:w-full bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full transition-all duration-500" />
                </div>
              </div>
            </motion.a>
          );
        })}
      </div>
    </AnimatedSection>
  );
}
