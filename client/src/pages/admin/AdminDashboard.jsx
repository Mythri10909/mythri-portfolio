import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaHome, FaBriefcase, FaProjectDiagram, FaCode, FaGraduationCap, FaCertificate, FaEnvelope, FaSignOutAlt, FaUpload, FaTrash, FaFile } from 'react-icons/fa';
import api from '../../api';

const tabs = [
  { id: 'home', label: 'Home Content', icon: FaHome },
  { id: 'experience', label: 'Experience', icon: FaBriefcase },
  { id: 'projects', label: 'Projects', icon: FaProjectDiagram },
  { id: 'skills', label: 'Skills', icon: FaCode },
  { id: 'education', label: 'Education', icon: FaGraduationCap },
  { id: 'certifications', label: 'Certifications', icon: FaCertificate },
  { id: 'messages', label: 'Messages', icon: FaEnvelope },
  { id: 'uploads', label: 'File Uploads', icon: FaUpload },
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('home');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) navigate('/admin');
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/admin');
  };

  return (
    <div className="min-h-screen bg-[#0a0f1a] flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900/50 border-r border-purple-500/10 p-4 flex flex-col">
        <h2 className="text-purple-400 font-mono text-lg font-bold mb-8 px-3">&lt;Admin /&gt;</h2>
        <nav className="flex-1 space-y-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all
                ${activeTab === tab.id
                  ? 'bg-purple-500/10 text-purple-300 border border-purple-500/20'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50 border border-transparent'}`}
            >
              <tab.icon className="text-base" />
              {tab.label}
            </button>
          ))}
        </nav>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 text-red-400 hover:bg-red-400/10 rounded-lg text-sm transition-all"
        >
          <FaSignOutAlt /> Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'home' && <HomeManager />}
            {activeTab === 'experience' && <CrudManager section="experience" fields={experienceFields} />}
            {activeTab === 'projects' && <CrudManager section="projects" fields={projectFields} />}
            {activeTab === 'skills' && <CrudManager section="skills" fields={skillFields} />}
            {activeTab === 'education' && <CrudManager section="education" fields={educationFields} />}
            {activeTab === 'certifications' && <CrudManager section="certifications" fields={certificationFields} />}
            {activeTab === 'messages' && <MessagesManager />}
            {activeTab === 'uploads' && <UploadsManager />}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

// Field definitions
const experienceFields = [
  { key: 'company', label: 'Company', type: 'text' },
  { key: 'role', label: 'Role', type: 'text' },
  { key: 'period', label: 'Period', type: 'text' },
  { key: 'location', label: 'Location', type: 'text' },
  { key: 'logo', label: 'Company Logo', type: 'file', accept: 'image/*' },
  { key: 'points', label: 'Points (one per line)', type: 'array' },
  { key: 'skills', label: 'Skills (comma separated)', type: 'tags' },
  { key: 'order', label: 'Order', type: 'number' },
];

const projectFields = [
  { key: 'title', label: 'Title', type: 'text' },
  { key: 'description', label: 'Description', type: 'textarea' },
  { key: 'image', label: 'Project Image', type: 'file', accept: 'image/*' },
  { key: 'tech', label: 'Tech (comma separated)', type: 'tags' },
  { key: 'githubUrl', label: 'GitHub URL', type: 'text' },
  { key: 'liveUrl', label: 'Live URL', type: 'text' },
  { key: 'order', label: 'Order', type: 'number' },
];

const skillFields = [
  { key: 'category', label: 'Category', type: 'text' },
  { key: 'items', label: 'Items (comma separated)', type: 'tags' },
  { key: 'order', label: 'Order', type: 'number' },
];

const educationFields = [
  { key: 'school', label: 'School', type: 'text' },
  { key: 'degree', label: 'Degree', type: 'text' },
  { key: 'period', label: 'Period', type: 'text' },
  { key: 'cgpa', label: 'CGPA', type: 'text' },
  { key: 'coursework', label: 'Coursework (comma separated)', type: 'tags' },
  { key: 'order', label: 'Order', type: 'number' },
];

const certificationFields = [
  { key: 'title', label: 'Title', type: 'text' },
  { key: 'issuer', label: 'Issuer', type: 'text' },
  { key: 'description', label: 'Description', type: 'text' },
  { key: 'link', label: 'Link', type: 'text' },
  { key: 'order', label: 'Order', type: 'number' },
];

// File Upload Component
function FileUploadField({ label, value, onChange, accept }) {
  const fileRef = useRef(null);
  const [uploading, setUploading] = useState(false);

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);
    try {
      const res = await api.post('/upload', formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('adminToken')}`,
          'Content-Type': 'multipart/form-data',
        },
      });
      onChange(res.data.url);
    } catch (err) {
      alert('Upload failed: ' + (err.response?.data?.error || err.message));
    }
    setUploading(false);
  };

  return (
    <div>
      <label className="text-slate-400 text-sm mb-1 block">{label}</label>
      <div className="flex items-center gap-3">
        <input
          type="text"
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder="File URL (or upload below)"
          className="flex-1 px-4 py-3 bg-[#0a0f1a] border border-slate-800 rounded-lg
                   text-white focus:border-purple-500 focus:outline-none"
        />
        <button
          type="button"
          onClick={() => fileRef.current.click()}
          disabled={uploading}
          className="px-4 py-3 bg-purple-500/10 border border-purple-500/30 text-purple-300 rounded-lg
                   hover:bg-purple-500/20 transition-all text-sm flex items-center gap-2 disabled:opacity-50"
        >
          <FaUpload className="text-xs" />
          {uploading ? 'Uploading...' : 'Upload'}
        </button>
        <input ref={fileRef} type="file" accept={accept} onChange={handleUpload} className="hidden" />
      </div>
      {value && (
        <div className="mt-2">
          {value.match(/\.(jpg|jpeg|png|gif|webp|svg)$/i) ? (
            <img src={value} alt="Preview" className="h-16 w-16 object-cover rounded-lg border border-slate-800" />
          ) : value.match(/\.pdf$/i) ? (
            <a href={value} target="_blank" rel="noreferrer" className="text-purple-300 text-xs flex items-center gap-1 hover:underline">
              <FaFile /> {value.split('/').pop()}
            </a>
          ) : (
            <p className="text-slate-500 text-xs">{value}</p>
          )}
        </div>
      )}
    </div>
  );
}

// Home Content Manager
function HomeManager() {
  const [data, setData] = useState({ greeting: '', typingTexts: [], subtitle: '', description: '', profileImage: '', resumeUrl: '' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.get('/home').then(res => {
      setData({ ...res.data, typingTexts: res.data.typingTexts || [] });
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      await api.put('/home', data, {
        headers: { Authorization: `Bearer ${localStorage.getItem('adminToken')}` }
      });
      alert('Saved!');
    } catch (err) {
      alert('Error saving: ' + (err.response?.data?.error || err.message));
    }
    setSaving(false);
  };

  if (loading) return <p className="text-slate-400">Loading...</p>;

  return (
    <div>
      <h2 className="text-2xl font-bold text-white mb-6">Home Content</h2>
      <div className="space-y-4 max-w-2xl">
        <Field label="Greeting" value={data.greeting} onChange={(v) => setData({ ...data, greeting: v })} />
        <div>
          <label className="text-slate-400 text-sm mb-1 block">Typing Texts (one per line)</label>
          <textarea
            value={(data.typingTexts || []).join('\n')}
            onChange={(e) => setData({ ...data, typingTexts: e.target.value.split('\n') })}
            rows={4}
            className="w-full px-4 py-3 bg-[#0a0f1a] border border-slate-800 rounded-lg
                     text-white focus:border-purple-500 focus:outline-none resize-none"
          />
        </div>
        <Field label="Subtitle" value={data.subtitle} onChange={(v) => setData({ ...data, subtitle: v })} />
        <div>
          <label className="text-slate-400 text-sm mb-1 block">Description</label>
          <textarea
            value={data.description}
            onChange={(e) => setData({ ...data, description: e.target.value })}
            rows={4}
            className="w-full px-4 py-3 bg-[#0a0f1a] border border-slate-800 rounded-lg
                     text-white focus:border-purple-500 focus:outline-none resize-none"
          />
        </div>
        <FileUploadField
          label="Profile Image"
          value={data.profileImage}
          onChange={(v) => setData({ ...data, profileImage: v })}
          accept="image/*"
        />
        <FileUploadField
          label="Resume (PDF)"
          value={data.resumeUrl}
          onChange={(v) => setData({ ...data, resumeUrl: v })}
          accept=".pdf"
        />
        <button onClick={handleSave} disabled={saving}
          className="px-6 py-2.5 bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-semibold rounded-lg hover:opacity-90 disabled:opacity-50">
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>
    </div>
  );
}

// Generic CRUD Manager
function CrudManager({ section, fields }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editItem, setEditItem] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const token = localStorage.getItem('adminToken');
  const headers = { Authorization: `Bearer ${token}` };

  const fetchItems = () => {
    api.get(`/${section}`).then(res => {
      setItems(res.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  };

  useEffect(() => { fetchItems(); }, [section]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleSave = async (formData) => {
    try {
      if (editItem) {
        await api.put(`/${section}/${editItem.id}`, formData, { headers });
      } else {
        await api.post(`/${section}`, formData, { headers });
      }
      setShowForm(false);
      setEditItem(null);
      fetchItems();
    } catch (err) {
      alert('Error: ' + (err.response?.data?.error || err.message));
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure?')) return;
    try {
      await api.delete(`/${section}/${id}`, { headers });
      fetchItems();
    } catch (err) {
      alert('Error: ' + (err.response?.data?.error || err.message));
    }
  };

  if (loading) return <p className="text-slate-400">Loading...</p>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white capitalize">{section}</h2>
        <button
          onClick={() => { setEditItem(null); setShowForm(true); }}
          className="px-4 py-2 bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-semibold rounded-lg text-sm hover:opacity-90"
        >
          + Add New
        </button>
      </div>

      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.id} className="p-4 rounded-xl bg-slate-900/50 border border-slate-800/50 flex items-center justify-between">
            <div className="flex items-center gap-3">
              {(item.logo || item.image) && (
                <img src={item.logo || item.image} alt="" className="w-10 h-10 rounded-lg object-cover border border-slate-700" />
              )}
              <div>
                <p className="text-white font-medium">
                  {item.title || item.company || item.category || item.school || item.name}
                </p>
                <p className="text-slate-400 text-sm">
                  {item.role || item.description?.substring(0, 50) || item.degree || item.issuer || ''}
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => { setEditItem(item); setShowForm(true); }}
                className="px-3 py-1.5 text-xs border border-purple-500/30 text-purple-300 rounded-lg hover:bg-purple-500/10"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(item.id)}
                className="px-3 py-1.5 text-xs border border-red-400/30 text-red-400 rounded-lg hover:bg-red-400/10"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
        {items.length === 0 && (
          <p className="text-slate-500 text-center py-8">No items yet. Add one!</p>
        )}
      </div>

      <AnimatePresence>
        {showForm && (
          <CrudForm
            fields={fields}
            initialData={editItem}
            onSave={handleSave}
            onClose={() => { setShowForm(false); setEditItem(null); }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

// CRUD Form Modal
function CrudForm({ fields, initialData, onSave, onClose }) {
  const [formData, setFormData] = useState(() => {
    const data = {};
    fields.forEach(f => {
      if (initialData) {
        if (f.type === 'tags') {
          data[f.key] = Array.isArray(initialData[f.key]) ? initialData[f.key].join(', ') : (initialData[f.key] || '');
        } else if (f.type === 'array') {
          data[f.key] = Array.isArray(initialData[f.key]) ? initialData[f.key].join('\n') : (initialData[f.key] || '');
        } else {
          data[f.key] = initialData[f.key] || '';
        }
      } else {
        data[f.key] = '';
      }
    });
    return data;
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const processed = {};
    fields.forEach(f => {
      if (f.type === 'tags') {
        processed[f.key] = formData[f.key].split(',').map(s => s.trim()).filter(Boolean);
      } else if (f.type === 'array') {
        processed[f.key] = formData[f.key].split('\n').map(s => s.trim()).filter(Boolean);
      } else if (f.type === 'number') {
        processed[f.key] = parseInt(formData[f.key]) || 0;
      } else {
        processed[f.key] = formData[f.key];
      }
    });
    onSave(processed);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-slate-900 border border-slate-800 w-full max-w-lg rounded-xl p-6 max-h-[80vh] overflow-y-auto"
      >
        <h3 className="text-xl font-bold text-white mb-5">
          {initialData ? 'Edit Item' : 'Add New Item'}
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          {fields.map((field) => (
            <div key={field.key}>
              {field.type === 'file' ? (
                <FileUploadField
                  label={field.label}
                  value={formData[field.key]}
                  onChange={(v) => setFormData({ ...formData, [field.key]: v })}
                  accept={field.accept}
                />
              ) : field.type === 'textarea' || field.type === 'array' ? (
                <div>
                  <label className="text-slate-400 text-sm mb-1 block">{field.label}</label>
                  <textarea
                    value={formData[field.key]}
                    onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-3 bg-[#0a0f1a] border border-slate-800 rounded-lg
                             text-white focus:border-purple-500 focus:outline-none resize-none"
                  />
                </div>
              ) : (
                <div>
                  <label className="text-slate-400 text-sm mb-1 block">{field.label}</label>
                  <input
                    type={field.type === 'number' ? 'number' : 'text'}
                    value={formData[field.key]}
                    onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                    className="w-full px-4 py-3 bg-[#0a0f1a] border border-slate-800 rounded-lg
                             text-white focus:border-purple-500 focus:outline-none"
                  />
                </div>
              )}
            </div>
          ))}
          <div className="flex gap-3 pt-2">
            <button type="submit"
              className="px-5 py-2.5 bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-semibold rounded-lg hover:opacity-90">
              Save
            </button>
            <button type="button" onClick={onClose}
              className="px-5 py-2.5 border border-slate-700 text-slate-400 rounded-lg hover:border-purple-500/30 hover:text-white">
              Cancel
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}

// Uploads Manager - standalone file manager
function UploadsManager() {
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef(null);

  const getHeaders = () => ({ Authorization: `Bearer ${localStorage.getItem('adminToken')}` });

  const fetchFiles = () => {
    api.get('/upload', { headers: getHeaders() }).then(res => setFiles(res.data)).catch(() => {});
  };

  useEffect(() => { fetchFiles(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);
    try {
      await api.post('/upload', formData, {
        headers: { ...getHeaders(), 'Content-Type': 'multipart/form-data' },
      });
      fetchFiles();
    } catch (err) {
      alert('Upload failed: ' + (err.response?.data?.error || err.message));
    }
    setUploading(false);
    e.target.value = '';
  };

  const handleDelete = async (filename) => {
    if (!window.confirm('Delete this file?')) return;
    try {
      await api.delete(`/upload/${filename}`, { headers: getHeaders() });
      fetchFiles();
    } catch (err) {
      alert('Error: ' + (err.response?.data?.error || err.message));
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">File Uploads</h2>
        <button
          onClick={() => fileRef.current.click()}
          disabled={uploading}
          className="px-4 py-2 bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-semibold rounded-lg text-sm hover:opacity-90 flex items-center gap-2 disabled:opacity-50"
        >
          <FaUpload className="text-xs" />
          {uploading ? 'Uploading...' : 'Upload File'}
        </button>
        <input ref={fileRef} type="file" accept="image/*,.pdf" onChange={handleUpload} className="hidden" />
      </div>

      <p className="text-slate-500 text-sm mb-4">
        Upload images (profile, logos, project screenshots) and PDFs (resume). Copy the URL to use in other sections.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {files.map((file) => (
          <div key={file.filename} className="p-3 rounded-xl bg-slate-900/50 border border-slate-800/50 group relative">
            {file.filename.match(/\.(jpg|jpeg|png|gif|webp|svg)$/i) ? (
              <img src={file.url} alt={file.filename} className="w-full h-28 object-cover rounded-lg mb-2" />
            ) : (
              <div className="w-full h-28 bg-slate-800/50 rounded-lg mb-2 flex items-center justify-center">
                <FaFile className="text-3xl text-purple-400" />
              </div>
            )}
            <p className="text-slate-400 text-xs truncate">{file.filename}</p>
            <div className="flex items-center gap-2 mt-2">
              <button
                onClick={() => { navigator.clipboard.writeText(file.url); alert('URL copied!'); }}
                className="flex-1 px-2 py-1 text-xs bg-purple-500/10 text-purple-300 rounded border border-purple-500/20 hover:bg-purple-500/20"
              >
                Copy URL
              </button>
              <button
                onClick={() => handleDelete(file.filename)}
                className="px-2 py-1 text-xs bg-red-500/10 text-red-400 rounded border border-red-500/20 hover:bg-red-500/20"
              >
                <FaTrash />
              </button>
            </div>
          </div>
        ))}
        {files.length === 0 && (
          <p className="text-slate-500 col-span-full text-center py-8">No files uploaded yet.</p>
        )}
      </div>
    </div>
  );
}

// Messages Manager
function MessagesManager() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  const getHeaders = () => ({ Authorization: `Bearer ${localStorage.getItem('adminToken')}` });

  useEffect(() => {
    api.get('/messages', { headers: getHeaders() }).then(res => {
      setMessages(res.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this message?')) return;
    try {
      await api.delete(`/messages/${id}`, { headers: getHeaders() });
      setMessages(messages.filter(m => m.id !== id));
    } catch (err) {
      alert('Error: ' + (err.response?.data?.error || err.message));
    }
  };

  if (loading) return <p className="text-slate-400">Loading...</p>;

  return (
    <div>
      <h2 className="text-2xl font-bold text-white mb-6">Messages</h2>
      <div className="space-y-3">
        {messages.map((msg) => (
          <div key={msg.id} className="p-5 rounded-xl bg-slate-900/50 border border-slate-800/50">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-white font-medium">{msg.name}</p>
                <p className="text-purple-300 text-sm">{msg.email}</p>
                {msg.subject && <p className="text-slate-400 text-sm mt-1 font-medium">{msg.subject}</p>}
              </div>
              <div className="flex items-center gap-3">
                <span className="text-slate-500 text-xs">
                  {new Date(msg.createdAt).toLocaleDateString()}
                </span>
                <button onClick={() => handleDelete(msg.id)}
                  className="text-red-400 text-xs hover:underline">Delete</button>
              </div>
            </div>
            <p className="text-slate-400 text-sm mt-3 leading-relaxed">{msg.message}</p>
          </div>
        ))}
        {messages.length === 0 && (
          <p className="text-slate-500 text-center py-8">No messages yet.</p>
        )}
      </div>
    </div>
  );
}

// Reusable Field
function Field({ label, value, onChange }) {
  return (
    <div>
      <label className="text-slate-400 text-sm mb-1 block">{label}</label>
      <input
        type="text" value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-3 bg-[#0a0f1a] border border-slate-800 rounded-lg
                 text-white focus:border-purple-500 focus:outline-none"
      />
    </div>
  );
}
