import { useState, useEffect, Fragment } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, ChevronUp, Trash2, ShieldBan, Sparkles, Send } from 'lucide-react'

const PREFERRED_BASE_URL = 'http://localhost:5000'

export default function AdminDashboard() {
  const [stats, setStats] = useState(null)
  const [registrations, setRegistrations] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
  const [expandedId, setExpandedId] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem('adminToken')
    if (!token) {
      navigate('/admin/login')
      return
    }
    fetchData()
  }, [filter, navigate])

  const fetchData = async () => {
    try {
      const token = localStorage.getItem('adminToken')
      const res = await axios.get(`${PREFERRED_BASE_URL}/api/admin/dashboard?event_category=${filter}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      setStats(res.data.stats)
      setRegistrations(res.data.registrations)
      setLoading(false)
    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.removeItem('adminToken')
        navigate('/admin/login')
      }
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to permanently delete this registration?")) return;
    try {
      const token = localStorage.getItem('adminToken')
      await axios.delete(`${PREFERRED_BASE_URL}/api/admin/registration/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      setRegistrations(registrations.filter(r => r.id !== id))
    } catch (err) {
      alert("Failed to delete.")
    }
  }

  const handleResend = async (id) => {
    try {
      const token = localStorage.getItem('adminToken')
      await axios.post(`${PREFERRED_BASE_URL}/api/admin/resend-qr/${id}`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      })
      alert("QR Ticket Resent to user successfully!")
    } catch(err) {
      alert("Failed to resend ticket.")
    }
  }

  const handleClearPending = async () => {
    if (!window.confirm("Purge ALL 'PENDING' registrations? This cannot be undone.")) return;
    try {
      const token = localStorage.getItem('adminToken')
      await axios.delete(`${PREFERRED_BASE_URL}/api/admin/clear-pending`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      fetchData() // Refresh list
    } catch (err) {
      alert("Failed to clear pending tasks.")
    }
  }

  if (loading) return <div className="min-h-screen bg-[#080616] text-white flex justify-center items-center font-bold text-xl">Initializing Terminal...</div>

  return (
    <div className="min-h-screen bg-[#080616] text-gray-100 p-4 sm:p-8 font-sans">
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-4">
          <div>
            <h1 className="text-4xl font-black text-white flex items-center gap-3">
              <ShieldBan className="text-pink-500" size={36} /> Admin Command
            </h1>
            <p className="text-gray-400 mt-1 text-sm tracking-widest uppercase">Secure Event Verification System</p>
          </div>
          <button 
            onClick={() => { localStorage.removeItem('adminToken'); navigate('/admin/login') }} 
            className="px-6 py-2 border-2 border-red-500/50 text-red-400 font-bold rounded-xl hover:bg-red-500 hover:text-white transition-all shadow-[0_0_15px_rgba(239,68,68,0.1)] hover:shadow-[0_0_20px_rgba(239,68,68,0.4)]"
          >
            Terminate Session
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="bg-blue-900/10 p-8 rounded-3xl border border-blue-500/20 backdrop-blur-md relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity"><Sparkles size={100} /></div>
            <p className="text-sm text-blue-300 mb-2 font-bold uppercase tracking-wider relative z-10">Verified Teams</p>
            <p className="text-6xl font-black text-white relative z-10">{stats?.totalRegistrations}</p>
          </motion.div>
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }} className="bg-emerald-900/10 p-8 rounded-3xl border border-emerald-500/20 backdrop-blur-md relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity"><ShieldBan size={100} /></div>
            <p className="text-sm text-emerald-300 mb-2 font-bold uppercase tracking-wider relative z-10">Total Verified Input</p>
            <p className="text-6xl font-black text-white relative z-10">₹{stats?.totalRevenue}</p>
          </motion.div>
        </div>

        <div className="bg-[#0b0920] rounded-3xl border border-white/10 shadow-2xl overflow-hidden backdrop-blur-md">
          <div className="flex flex-col sm:flex-row justify-between items-center p-6 border-b border-white/5 gap-4">
            <h2 className="text-xl font-bold flex items-center gap-2">Data Logs</h2>
            <div className="flex items-center gap-3">
              <button 
                onClick={handleClearPending}
                className="px-4 py-2 bg-pink-500/10 text-pink-500 hover:bg-pink-500 hover:text-white border border-pink-500/30 rounded-lg text-sm font-bold transition-all flex items-center gap-2"
              >
                <Trash2 size={16} /> Purge Pending
              </button>
              <select value={filter} onChange={(e) => setFilter(e.target.value)} className="bg-black/40 border border-white/10 text-white font-semibold rounded-lg px-4 py-2 outline-none focus:border-blue-500 transition-colors">
                <option value="all">All Events</option>
                <option value="hackathon">Hackathon</option>
                <option value="debate">Debate</option>
                <option value="poster_making">Poster</option>
                <option value="idea_pitching">Idea Pitch</option>
              </select>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-black/20 text-gray-400 text-xs uppercase tracking-wider">
                  <th className="py-4 px-6 font-bold">UID / Event</th>
                  <th className="py-4 px-6 font-bold">Registry</th>
                  <th className="py-4 px-6 font-bold">State</th>
                  <th className="py-4 px-6 font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence>
                  {registrations.map(reg => {
                    const isExpanded = expandedId === reg.id;
                    const leader = reg.participants.find(p => p.is_leader) || reg.participants[0]

                    return (
                      <Fragment key={reg.id}>
                        <motion.tr 
                          layout
                          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                          className={`border-b border-white/5 transition-colors cursor-pointer ${isExpanded ? 'bg-white/5' : 'hover:bg-white/[0.02]'}`}
                          onClick={() => setExpandedId(isExpanded ? null : reg.id)}
                        >
                          <td className="py-5 px-6">
                            <div className="font-mono text-blue-400 font-bold">{reg.unique_team_code}</div>
                            <div className="text-xs text-gray-500 uppercase tracking-widest mt-1">{reg.event_category}</div>
                          </td>
                          <td className="py-5 px-6">
                            <div className="font-bold text-white text-lg">{reg.team_name}</div>
                            <div className="text-xs text-gray-400 mt-1">{reg.participation_type} &bull; {reg.total_members} members &bull; ₹{reg.amount_paid}</div>
                          </td>
                          <td className="py-5 px-6">
                            <span className={`px-3 py-1 text-xs rounded-full font-black tracking-widest uppercase border ${reg.payment_status === 'PAID' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-[0_0_10px_rgba(52,211,153,0.2)]' : 'bg-orange-500/10 text-orange-400 border-orange-500/20'}`}>
                              {reg.payment_status}
                            </span>
                          </td>
                          <td className="py-5 px-6 text-right">
                            <div className="flex justify-end gap-3 items-center">
                              {reg.payment_status === 'PAID' && (
                                <button 
                                  onClick={(e) => { e.stopPropagation(); handleResend(reg.id) }} 
                                  className="p-2 text-gray-500 hover:text-blue-400 hover:bg-blue-400/10 rounded-lg transition"
                                  title="Resend QR Ticket"
                                >
                                  <Send size={18} />
                                </button>
                              )}
                              <button 
                                onClick={(e) => { e.stopPropagation(); handleDelete(reg.id) }} 
                                className="p-2 text-gray-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition"
                                title="Delete Record"
                              >
                                <Trash2 size={18} />
                              </button>
                              <div className="text-gray-500">
                                {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                              </div>
                            </div>
                          </td>
                        </motion.tr>

                        <AnimatePresence>
                          {isExpanded && (
                            <motion.tr
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="bg-black/30 w-full"
                            >
                              <td colSpan="4" className="p-0">
                                <div className="p-6 border-b border-white/5">
                                  <h4 className="text-xs font-bold text-gray-500 mb-4 uppercase tracking-widest">Roster Breakdown</h4>
                                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                                    {reg.participants.map((p, i) => (
                                      <div key={p.id} className="bg-white/5 p-4 rounded-xl border border-white/5 relative">
                                        {p.is_leader && <div className="absolute top-0 right-0 bg-blue-500 text-white text-[9px] font-black px-2 py-1 rounded-bl-xl rounded-tr-xl uppercase tracking-widest">Captain</div>}
                                        <p className="font-bold text-white mb-1 truncate pr-16">{p.name}</p>
                                        <p className="text-xs text-gray-400 font-mono mb-2">{p.registration_number}</p>
                                        <div className="space-y-1">
                                          <p className="text-xs text-gray-500 truncate">{p.email}</p>
                                          <p className="text-xs text-gray-500">{p.mobile}</p>
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </td>
                            </motion.tr>
                          )}
                        </AnimatePresence>
                      </Fragment>
                    )
                  })}
                </AnimatePresence>
              </tbody>
            </table>
            
            {registrations.length === 0 && (
              <div className="text-center py-16 text-gray-500 font-medium">
                No telemetry found in this sector.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
