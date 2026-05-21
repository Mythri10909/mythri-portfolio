import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaBookOpen } from 'react-icons/fa';
import AnimatedSection from '../components/AnimatedSection';
import api from '../api';

const fallbackData = [
  {
    school: 'Sree Rama Engineering College, JNTUA',
    degree: 'Bachelor of Engineering (B.E.), Computer Science',
    period: '2021 - 2025',
    cgpa: '8.4 / 10',
    coursework: [
      'Data Structures & Algorithms', 'Object-Oriented Programming',
      'Database Management Systems', 'Operating Systems',
      'Computer Networks', 'Software Engineering',
      'Design & Analysis of Algorithms', 'Compiler Design',
      'Computer Organization & Architecture'
    ],
  },
];

export default function Education() {
  const [education, setEducation] = useState(fallbackData);

  useEffect(() => {
    api.get('/education').then(res => {
      if (res.data.length) setEducation(res.data);
    }).catch(() => {});
  }, []);

  return (
    <AnimatedSection id="education">
      <h2 className="numbered-heading">Education</h2>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-purple-500/50 via-cyan-500/30 to-transparent hidden md:block" />

        {education.map((edu, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
            className="relative md:pl-16 mb-8"
          >
            {/* Timeline dot */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, type: 'spring' }}
              className="absolute left-4 top-8 w-5 h-5 rounded-full bg-gradient-to-br from-purple-400 to-cyan-400 border-4 border-[#0a0f1a] hidden md:block shadow-lg shadow-purple-500/30"
            />

            <div className="group p-8 rounded-2xl bg-slate-900/40 border border-slate-800/50
                          hover:border-purple-500/30 transition-all duration-500 relative overflow-hidden">
              {/* Background gradient on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-start gap-4 mb-6">
                  <motion.div
                    whileHover={{ rotate: 10, scale: 1.1 }}
                    className="p-3 rounded-xl bg-gradient-to-br from-purple-500/20 to-cyan-500/20 border border-purple-500/20 w-fit"
                  >
                    <FaGraduationCap className="text-purple-300 text-2xl" />
                  </motion.div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-white">{edu.school}</h3>
                    <p className="text-slate-300 mt-1">{edu.degree}</p>
                    <div className="flex flex-wrap items-center gap-4 mt-2">
                      <span className="text-purple-300 font-mono text-sm px-2 py-0.5 bg-purple-500/10 rounded-md border border-purple-500/20">
                        {edu.period}
                      </span>
                      <span className="text-cyan-300 font-mono text-sm px-2 py-0.5 bg-cyan-500/10 rounded-md border border-cyan-500/20">
                        CGPA: {edu.cgpa}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Coursework */}
                {edu.coursework && edu.coursework.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-slate-800/50">
                    <div className="flex items-center gap-2 mb-4">
                      <FaBookOpen className="text-purple-400 text-sm" />
                      <h4 className="text-slate-200 font-medium text-sm">Relevant Coursework</h4>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                      {edu.coursework.map((course, j) => (
                        <motion.div
                          key={j}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: j * 0.04 }}
                          whileHover={{ x: 4 }}
                          className="flex items-center gap-2 text-slate-400 text-sm py-1.5 px-2 rounded-md
                                   hover:bg-slate-800/50 hover:text-slate-200 transition-all duration-200"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-purple-400 to-cyan-400 flex-shrink-0" />
                          {course}
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </AnimatedSection>
  );
}
