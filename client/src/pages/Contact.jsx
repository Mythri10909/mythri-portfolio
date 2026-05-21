import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaPaperPlane, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';
import AnimatedSection from '../components/AnimatedSection';
import api from '../api';

const contactInfo = [
  { icon: <FaEnvelope />, label: 'Email', value: 'cnmythrireddy718@gmail.com', color: 'from-purple-400 to-pink-400' },
  { icon: <FaPhone />, label: 'Phone', value: '+91 81437 70401', color: 'from-cyan-400 to-blue-400' },
  { icon: <FaMapMarkerAlt />, label: 'Location', value: 'Bengaluru, India', color: 'from-amber-400 to-orange-400' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/messages', form);
      setStatus('success');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus('error');
    }
    setLoading(false);
    setTimeout(() => setStatus(''), 4000);
  };

  const inputClass = (field) => `w-full px-4 py-3.5 bg-slate-900/50 border rounded-xl
    text-white placeholder:text-slate-500 transition-all duration-300 outline-none
    ${focused === field
      ? 'border-purple-500/60 shadow-lg shadow-purple-500/10'
      : 'border-slate-800/50 hover:border-slate-700'}`;

  return (
    <AnimatedSection id="contact">
      <h2 className="numbered-heading">Get In Touch</h2>

      <div className="grid md:grid-cols-5 gap-10">
        {/* Left - Info */}
        <motion.div
          className="md:col-span-2 space-y-6"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-slate-400 leading-relaxed">
            I'm currently looking for new opportunities. Whether you have a question
            or just want to say hi, my inbox is always open!
          </p>

          <div className="space-y-4">
            {contactInfo.map((info, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ x: 5 }}
                className="group flex items-center gap-4 p-3 rounded-xl
                         hover:bg-slate-900/50 transition-all duration-300"
              >
                <div className={`p-2.5 rounded-lg bg-gradient-to-br ${info.color} bg-opacity-10 border border-slate-800/50
                              group-hover:scale-110 transition-transform duration-300`}>
                  <span className="text-white text-sm">{info.icon}</span>
                </div>
                <div>
                  <p className="text-slate-500 text-xs font-mono uppercase">{info.label}</p>
                  <p className="text-slate-300 text-sm">{info.value}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Decorative */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="hidden md:block pt-6"
          >
            <div className="p-4 rounded-xl border border-dashed border-slate-800/50">
              <p className="text-slate-500 text-xs font-mono text-center">
                Response time: within 24 hours
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Right - Form */}
        <motion.form
          onSubmit={handleSubmit}
          className="md:col-span-3 space-y-4"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="p-6 rounded-2xl bg-slate-900/30 border border-slate-800/50 space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <input
                  type="text" placeholder="Your Name" required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  onFocus={() => setFocused('name')}
                  onBlur={() => setFocused('')}
                  className={inputClass('name')}
                />
              </div>
              <div>
                <input
                  type="email" placeholder="Your Email" required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  onFocus={() => setFocused('email')}
                  onBlur={() => setFocused('')}
                  className={inputClass('email')}
                />
              </div>
            </div>

            <input
              type="text" placeholder="Subject"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              onFocus={() => setFocused('subject')}
              onBlur={() => setFocused('')}
              className={inputClass('subject')}
            />

            <textarea
              placeholder="Your Message" required rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              onFocus={() => setFocused('message')}
              onBlur={() => setFocused('')}
              className={`${inputClass('message')} resize-none`}
            />

            <div className="flex items-center gap-4 pt-2">
              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-3.5 bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-semibold
                         rounded-xl transition-all duration-300 shadow-lg shadow-purple-500/20
                         hover:shadow-purple-500/40 disabled:opacity-50 disabled:cursor-not-allowed
                         flex items-center gap-2 text-sm"
              >
                {loading ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                  />
                ) : (
                  <FaPaperPlane className="text-xs" />
                )}
                {loading ? 'Sending...' : 'Send Message'}
              </motion.button>

              <AnimatePresence>
                {status === 'success' && (
                  <motion.p
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-green-400 text-sm flex items-center gap-2"
                  >
                    <FaCheckCircle /> Sent successfully!
                  </motion.p>
                )}
                {status === 'error' && (
                  <motion.p
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-red-400 text-sm flex items-center gap-2"
                  >
                    <FaTimesCircle /> Something went wrong.
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.form>
      </div>
    </AnimatedSection>
  );
}
