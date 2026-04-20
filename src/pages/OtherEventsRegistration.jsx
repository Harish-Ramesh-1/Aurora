import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, User, Users, CheckCircle, Flame, AlertTriangle } from 'lucide-react'
import { useForm, useFieldArray } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { useTheme } from '../context/ThemeContext'
import axios from 'axios'

const PREFERRED_BASE_URL = 'http://localhost:5000'

const EVENT_CONFIG = {
  'idea-pitching': {
    name: 'Idea Pitching',
    apiValue: 'idea_pitching',
    price: 69,
    priceNote: 'per member (1-3 members)',
    allowSolo: true,
    allowSquad: true,
    maxMembers: 3,
  },
  'debate': {
    name: 'Debate',
    apiValue: 'debate',
    price: 49,
    priceNote: 'strictly solo',
    allowSolo: true,
    allowSquad: false,
    maxMembers: 1,
  },
  'poster-making': {
    name: 'Poster Making',
    apiValue: 'poster_making',
    price: 49,
    priceNote: 'strictly solo',
    allowSolo: true,
    allowSquad: false,
    maxMembers: 1,
  }
}

const participantSchema = z.object({
  name: z.string().min(2, "Name is required"),
  registration_number: z.string().min(5, "Valid Reg No required"),
  email: z.string().email("Valid email required"),
  mobile: z.string().regex(/^[0-9]{10}$/, "10 digit mobile valid needed")
})

const loadRazorpayCore = () => {
    return new Promise((resolve) => {
        const script = document.createElement("script");
        script.src = "https://checkout.razorpay.com/v1/checkout.js";
        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);
        document.body.appendChild(script);
    });
};

export default function OtherEventsRegistration() {
  const navigate = useNavigate()
  const { eventId } = useParams()
  const { dark } = useTheme()
  const [successData, setSuccessData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [apiErrors, setApiErrors] = useState([])

  const config = EVENT_CONFIG[eventId]

  const schema = z.object({
    participation_type: z.enum(["Solo", "Squad"]),
    team_name: z.string().min(2, "Team name / Alias is required"),
    members: z.array(participantSchema).min(1).max(config?.maxMembers || 5)
  }).refine(data => {
    if (data.participation_type === 'Squad' && data.members.length < 2) return false;
    return true;
  }, { message: "Squads must have at least 2 members", path: ["members"] });

  const { register, control, handleSubmit, watch, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      participation_type: 'Solo',
      team_name: '',
      members: [{ name: '', registration_number: '', email: '', mobile: '' }]
    }
  })

  const { fields, append, remove } = useFieldArray({ control, name: 'members' })
  const participation_type = watch('participation_type')
  const membersWatch = watch('members')
  const teamNameWatch = watch('team_name')

  if (!config) {
    return <div className="min-h-screen pt-[100px] flex justify-center text-red-500 font-bold text-xl">Invalid Event Category</div>
  }

  // Dynamic Multiplier Pricing Match:
  const totalAmount = config.price * membersWatch.length;

  useEffect(() => {
    if (participation_type === 'Solo' && fields.length > 1) {
      for (let i = fields.length - 1; i > 0; i--) remove(i)
    } else if (participation_type === 'Squad' && fields.length < 2) {
      append({ name: '', registration_number: '', email: '', mobile: '' })
    }
  }, [participation_type])

  // Real-time API Duplicate Checks
  useEffect(() => {
    const timeoutId = setTimeout(async () => {
        const payload = {
            event_category: config.apiValue,
            team_name: teamNameWatch,
            emails: membersWatch.map(m => m.email).filter(e => e.includes('@')),
            registration_numbers: membersWatch.map(m => m.registration_number).filter(r => r.length > 4)
        };
        try {
            const res = await axios.post(`${PREFERRED_BASE_URL}/api/payment/check-availability`, payload);
            setApiErrors(res.data.errors || []);
        } catch (e) {
            console.error("Availability check failed");
        }
    }, 700);
    return () => clearTimeout(timeoutId);
  }, [teamNameWatch, membersWatch, config.apiValue]);

  const hasApiErrors = apiErrors.length > 0;

  const getFieldError = (field, index, subkey) => {
      if (field === 'team_name') return apiErrors.find(e => e.field === 'team_name')?.message;
      if (subkey === 'email') return apiErrors.find(e => e.field === 'email' && e.value === membersWatch[index].email)?.message;
      if (subkey === 'registration_number') return apiErrors.find(e => e.field === 'registration_number' && e.value === membersWatch[index].registration_number)?.message;
      return null;
  }

  const onSubmit = async (data) => {
    if (hasApiErrors) return;
    setLoading(true)
    const res = await loadRazorpayCore()
    if (!res) { alert("SDK failed"); setLoading(false); return; }

    try {
      const initResp = await axios.post(`${PREFERRED_BASE_URL}/api/payment/initiate`, {
        event_category: config.apiValue,
        ...data
      })
      const { order_id, amount, team_code, key_id } = initResp.data

      const options = {
        key: key_id,
        amount: amount.toString(),
        currency: "INR",
        name: "Aurora 26",
        description: `${config.name} Registration`,
        order_id: order_id,
        handler: async function (response) {
          try {
            const verifyResp = await axios.post(`${PREFERRED_BASE_URL}/api/payment/verify-instant`, { razorpay_order_id: response.razorpay_order_id, razorpay_payment_id: response.razorpay_payment_id, razorpay_signature: response.razorpay_signature });
            if (verifyResp.data.success) setSuccessData(verifyResp.data.team_code)
          } catch (err) { alert("Verification failed.") }
        },
        prefill: { name: data.members[0].name, email: data.members[0].email, contact: data.members[0].mobile },
        theme: { color: dark ? "#162E93" : "#355872" }
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();
    } catch (err) {
      alert(err.response?.data?.error || "Initiation failed")
    }
    setLoading(false)
  }

  const bg = dark ? '#080616' : '#F7F8F0'
  const cardBg = dark ? 'rgba(26,25,83,0.55)' : 'rgba(156,213,255,0.10)'
  const cardBdr = dark ? 'rgba(22,46,147,0.32)' : 'rgba(122,170,206,0.30)'
  const heading = dark ? '#ffffff' : '#355872'
  const sub = dark ? 'rgba(255,255,255,0.58)' : 'rgba(53,88,114,0.66)'

  if (successData) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6" style={{ background: bg }}>
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="rounded-2xl p-10 text-center max-w-sm w-full" style={{ background: cardBg, border: `1px solid ${cardBdr}` }}>
          <CheckCircle className="mx-auto mb-4" size={50} color="#4ade80" />
          <h2 className="text-2xl font-bold mb-2" style={{ color: heading }}>Payment Successful!</h2>
          <p className="mb-4" style={{ color: sub }}>Your registration is confirmed. A QR Ticket has been sent to your email.</p>
          <div className="p-4 rounded-xl mb-6 font-mono text-xl font-bold bg-black/20 text-white tracking-widest border border-white/10">
            {successData}
          </div>
          <button onClick={() => navigate('/')} className="w-full py-3 rounded-xl font-bold text-white bg-blue-600 hover:bg-blue-700 transition">Return Home</button>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-[100px] pb-20 px-4 sm:px-8" style={{ background: bg, color: heading }}>
      <div className="max-w-3xl mx-auto">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm font-medium mb-8 hover:underline" style={{ color: sub }}>
          <ArrowLeft size={16} /> Back
        </button>

        <div className="flex items-center gap-3 mb-2">
            <Flame className="text-blue-500" size={32} />
            <h1 className="text-3xl sm:text-4xl font-black">{config.name}</h1>
        </div>
        <p className="mb-10 text-[15px]" style={{ color: sub }}>
            Pricing: ₹{config.price} {config.priceNote}
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="p-6 rounded-2xl" style={{ background: cardBg, border: `1px solid ${cardBdr}` }}>
            
            {config.allowSquad && (
                <>
                    <h2 className="text-xl font-bold mb-4">Participation Type</h2>
                    <div className="flex gap-4 mb-4">
                        <label className="flex-1 cursor-pointer">
                            <input type="radio" value="Solo" {...register('participation_type')} className="peer sr-only" />
                            <div className="p-4 rounded-xl text-center border-2 peer-checked:border-blue-500 peer-checked:bg-blue-500/10 transition-all border-transparent bg-black/10">
                            <User className="mx-auto mb-2" />
                            <span className="font-bold">Solo</span>
                            </div>
                        </label>
                        <label className="flex-1 cursor-pointer">
                            <input type="radio" value="Squad" {...register('participation_type')} className="peer sr-only" />
                            <div className="p-4 rounded-xl text-center border-2 peer-checked:border-blue-500 peer-checked:bg-blue-500/10 transition-all border-transparent bg-black/10">
                            <Users className="mx-auto mb-2" />
                            <span className="font-bold">Squad (Max {config.maxMembers})</span>
                            </div>
                        </label>
                    </div>
                </>
            )}
            
            <div className="mt-4">
                <label className="block text-sm font-medium mb-1">{participation_type === 'Solo' ? "Team Name / Alias *" : "Team Name *"}</label>
                <div className="relative">
                    <input {...register('team_name')} className={`w-full p-3 rounded-lg bg-black/20 outline-none border focus:border-blue-500 text-white ${getFieldError('team_name') ? 'border-red-500' : 'border-transparent'}`} placeholder="e.g. Innovators" />
                    {getFieldError('team_name') && <AlertTriangle className="absolute right-3 top-3 text-red-500" size={18} />}
                </div>
                {errors.team_name && <p className="text-red-400 text-xs mt-1">{errors.team_name.message}</p>}
                {getFieldError('team_name') && <p className="text-red-400 text-xs mt-1 font-bold">This Team Name is taken!</p>}
            </div>
            {errors.members?.root && <p className="text-red-400 text-xs mt-2">{errors.members.root.message}</p>}
          </div>

          <div className="space-y-4">
            {fields.map((field, index) => (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} key={field.id} className="p-6 rounded-2xl relative" style={{ background: cardBg, border: `1px solid ${cardBdr}` }}>
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-lg">{index === 0 ? "Captain / Solo" : `Member ${index + 1}`}</h3>
                  {index > 0 && participation_type === 'Squad' && (
                    <button type="button" onClick={() => remove(index)} className="text-red-400 text-sm hover:underline">Remove</button>
                  )}
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <input {...register(`members.${index}.name`)} className="w-full p-3 rounded-lg bg-black/20 outline-none border border-transparent focus:border-blue-500 text-white" placeholder="Full Name *" />
                    {errors.members?.[index]?.name && <p className="text-red-400 text-xs mt-1">{errors.members[index].name.message}</p>}
                  </div>
                  <div>
                    <div className="relative">
                        <input {...register(`members.${index}.registration_number`)} className={`w-full p-3 rounded-lg bg-black/20 outline-none border focus:border-blue-500 text-white ${getFieldError('registration_number', index, 'registration_number') ? 'border-red-500' : 'border-transparent'}`} placeholder="Registration Number *" />
                        {getFieldError('registration_number', index, 'registration_number') && <AlertTriangle className="absolute right-3 top-3 text-red-500" size={18} />}
                    </div>
                    {errors.members?.[index]?.registration_number && <p className="text-red-400 text-xs mt-1">{errors.members[index].registration_number.message}</p>}
                    {getFieldError('registration_number', index, 'registration_number') && <p className="text-red-400 text-xs mt-1 font-bold">Taken!</p>}
                  </div>
                  <div>
                    <div className="relative">
                        <input {...register(`members.${index}.email`)} className={`w-full p-3 rounded-lg bg-black/20 outline-none border focus:border-blue-500 text-white ${getFieldError('email', index, 'email') ? 'border-red-500' : 'border-transparent'}`} placeholder="Email Address *" />
                        {getFieldError('email', index, 'email') && <AlertTriangle className="absolute right-3 top-3 text-red-500" size={18} />}
                    </div>
                    {errors.members?.[index]?.email && <p className="text-red-400 text-xs mt-1">{errors.members[index].email.message}</p>}
                    {getFieldError('email', index, 'email') && <p className="text-red-400 text-xs mt-1 font-bold">Taken!</p>}
                  </div>
                  <div>
                    <input {...register(`members.${index}.mobile`)} className="w-full p-3 rounded-lg bg-black/20 outline-none border border-transparent focus:border-blue-500 text-white" placeholder="10-digit Mobile *" />
                    {errors.members?.[index]?.mobile && <p className="text-red-400 text-xs mt-1">{errors.members[index].mobile.message}</p>}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {participation_type === 'Squad' && fields.length < config.maxMembers && (
            <button type="button" onClick={() => append({ name: '', registration_number: '', email: '', mobile: '' })} className="w-full py-4 text-sm font-semibold rounded-2xl border-2 border-dashed border-blue-500/30 hover:border-blue-500/60 hover:bg-blue-500/10 transition-colors" style={{ color: heading }}>
              + Add Squad Member
            </button>
          )}

          <div className="sticky bottom-6 left-0 right-0 max-w-3xl mx-auto p-4 rounded-2xl flex justify-between items-center z-50 backdrop-blur-md shadow-2xl" style={{ background: dark ? 'rgba(26,25,83,0.8)' : 'rgba(255,255,255,0.9)', border: `1px solid ${cardBdr}` }}>
            <div>
              <span className="text-sm opacity-70">Total Amount:</span>
              <div className="text-2xl font-black">₹{totalAmount}</div>
            </div>
            <button type="submit" disabled={loading || hasApiErrors} className="px-8 py-3 rounded-xl font-bold text-white transition disabled:opacity-50 disabled:cursor-not-allowed bg-blue-600 hover:bg-blue-700">
              {loading ? "Processing..." : hasApiErrors ? "Fix Errors to Continue" : "Pay & Register"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
