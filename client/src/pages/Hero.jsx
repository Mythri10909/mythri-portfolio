import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaDownload, FaArrowRight } from 'react-icons/fa';
import { HiStatusOnline } from 'react-icons/hi';

const typingTexts = ['Aspiring Software Engineer', 'Full Stack Developer', 'React & Node.js Enthusiast', 'Quick Learner'];

export default function Hero() {
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const currentText = typingTexts[textIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (charIndex < currentText.length) {
          setCharIndex(charIndex + 1);
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (charIndex > 0) {
          setCharIndex(charIndex - 1);
        } else {
          setIsDeleting(false);
          setTextIndex((textIndex + 1) % typingTexts.length);
        }
      }
    }, isDeleting ? 40 : 80);
    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, textIndex]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: (e.clientX - rect.left - rect.width / 2) / 20,
      y: (e.clientY - rect.top - rect.height / 2) / 20,
    });
  };

  return (
    <section id="hero" className="min-h-screen flex items-center px-6 md:px-16 lg:px-24 relative overflow-hidden">
      {/* Ambient gradient blobs */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.05, 0.08, 0.05] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-purple-600 rounded-full blur-[120px] pointer-events-none"
      />
      <motion.div
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.05, 0.08, 0.05] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-cyan-600 rounded-full blur-[120px] pointer-events-none"
      />
      <motion.div
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-pink-600/5 rounded-full blur-[100px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
        
        {/* Left - Text Content */}
        <div className="order-2 md:order-1">
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-purple-500/20 bg-purple-500/5 mb-6"
          >
            <HiStatusOnline className="text-green-400 text-sm animate-pulse" />
            <span className="text-slate-400 text-xs font-mono">Available for opportunities</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-purple-300 font-mono text-sm md:text-base mb-3 tracking-wider">
              Hello, I'm
            </p>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1]"
          >
            C N{' '}
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
              Mythri
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-4 h-12 md:h-14 flex items-center"
          >
            <span className="text-xl md:text-2xl text-slate-500 font-light">
              {'< '}
            </span>
            <span className="text-xl md:text-2xl font-semibold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mx-1">
              {typingTexts[textIndex].substring(0, charIndex)}
            </span>
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.8, repeat: Infinity }}
              className="text-xl md:text-2xl text-purple-400"
            >
              |
            </motion.span>
            <span className="text-xl md:text-2xl text-slate-500 font-light">
              {' />'}
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-slate-400 mt-6 text-base md:text-lg leading-relaxed max-w-lg"
          >
            A passionate fresher eager to build impactful web applications.
            Skilled in full-stack development with hands-on project experience
            and a strong foundation in DSA & problem solving.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="flex flex-wrap items-center gap-4 mt-8"
          >
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="group px-7 py-3.5 bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-semibold rounded-lg
                        transition-all duration-300 shadow-lg shadow-purple-500/20
                        hover:shadow-purple-500/40 text-sm flex items-center gap-2"
            >
              Let's Connect
              <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform" />
            </motion.a>
            <motion.a
              href="/images/Mythri SWE Resume.pdf"
              target="_blank"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-6 py-3 border border-purple-500/40 text-purple-300 rounded-lg font-mono text-sm
                       hover:bg-purple-500/10 hover:border-purple-400/60 transition-all duration-300
                       flex items-center gap-2"
            >
              <FaDownload className="text-xs" /> Resume
            </motion.a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="flex items-center gap-5 mt-10"
          >
            <div className="h-px w-12 bg-slate-700" />
            {[
              { icon: <FaGithub />, href: 'https://github.com/Mythri10909' },
              { icon: <FaLinkedin />, href: 'https://www.linkedin.com/in/cn-mythri' },
              { icon: <FaEnvelope />, href: 'mailto:cnmythrireddy718@gmail.com' },
            ].map((social, i) => (
              <motion.a
                key={i}
                href={social.href}
                target={social.href.startsWith('mailto') ? undefined : '_blank'}
                rel="noreferrer"
                whileHover={{ y: -3, scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                className="text-slate-400 hover:text-purple-300 transition-colors duration-300 text-xl
                          p-2.5 rounded-xl hover:bg-purple-500/10 border border-transparent hover:border-purple-500/20"
              >
                {social.icon}
              </motion.a>
            ))}
            <div className="h-px w-12 bg-slate-700" />
          </motion.div>
        </div>

        {/* Right - Profile Image with 3D tilt */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5, type: 'spring', stiffness: 100 }}
          className="order-1 md:order-2 flex justify-center"
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setMousePos({ x: 0, y: 0 })}
        >
          <motion.div
            className="relative"
            animate={{ rotateX: -mousePos.y, rotateY: mousePos.x }}
            transition={{ type: 'spring', stiffness: 100, damping: 20 }}
            style={{ perspective: '1000px' }}
          >
            {/* Decorative rings */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute -inset-6 border border-purple-500/20 rounded-full"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              className="absolute -inset-12 border border-cyan-500/10 rounded-full border-dashed"
            />
            
            {/* Glowing dots on rings */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute -inset-6"
            >
              <div className="absolute top-0 left-1/2 w-2.5 h-2.5 bg-purple-400 rounded-full shadow-lg shadow-purple-400/60" />
            </motion.div>
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              className="absolute -inset-12"
            >
              <div className="absolute bottom-0 right-1/4 w-2 h-2 bg-cyan-400 rounded-full shadow-lg shadow-cyan-400/60" />
            </motion.div>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
              className="absolute -inset-9"
            >
              <div className="absolute left-0 top-1/2 w-1.5 h-1.5 bg-pink-400 rounded-full shadow-lg shadow-pink-400/60" />
            </motion.div>

            {/* Image container */}
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden
                          border-2 border-purple-500/30 shadow-2xl shadow-purple-500/10
                          ring-1 ring-purple-500/10 ring-offset-4 ring-offset-[#0a0f1a]">
              <img src="/images/Photo.png" alt="C N Mythri" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1a]/40 to-transparent" />
            </div>

            {/* Floating badges */}
            <motion.div
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-3 -right-3 px-4 py-2.5 rounded-xl shadow-xl
                       bg-slate-900/80 backdrop-blur-md border border-purple-500/20"
            >
              <p className="text-purple-300 font-mono text-xs font-medium">300+ DSA</p>
            </motion.div>

            <motion.div
              animate={{ y: [5, -5, 5] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-4 -left-6 px-4 py-2.5 rounded-xl shadow-xl
                       bg-slate-900/80 backdrop-blur-md border border-cyan-500/20"
            >
              <p className="text-cyan-300 font-mono text-xs font-medium">Fresher</p>
            </motion.div>

            <motion.div
              animate={{ y: [-3, 6, -3] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className="absolute -top-4 right-4 px-4 py-2.5 rounded-xl shadow-xl
                       bg-slate-900/80 backdrop-blur-md border border-pink-500/20"
            >
              <p className="text-pink-300 font-mono text-xs font-medium">React</p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-slate-500 font-mono text-xs tracking-widest uppercase">scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 border-2 border-slate-700 rounded-full flex justify-center pt-1.5"
        >
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-2 bg-purple-400 rounded-full"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
