import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="py-8 text-center border-t border-slate-800/50">
      <div className="flex justify-center gap-6 mb-4">
        <a href="https://github.com/Mythri10909" target="_blank" rel="noreferrer"
           className="text-slate-400 hover:text-purple-300 transition-colors text-xl">
          <FaGithub />
        </a>
        <a href="https://www.linkedin.com/in/cn-mythri" target="_blank" rel="noreferrer"
           className="text-slate-400 hover:text-purple-300 transition-colors text-xl">
          <FaLinkedin />
        </a>
        <a href="mailto:cnmythrireddy718@gmail.com"
           className="text-slate-400 hover:text-purple-300 transition-colors text-xl">
          <FaEnvelope />
        </a>
      </div>
      <p className="text-slate-500 font-mono text-sm">
        Designed & Built by <span className="text-purple-400">C N Mythri</span>
      </p>
    </footer>
  );
}
