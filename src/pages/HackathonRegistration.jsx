import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, User, Users, CheckCircle, AlertTriangle, Check } from 'lucide-react'
import { useForm, useFieldArray } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { useTheme } from '../context/ThemeContext'
import axios from 'axios'

const PREFERRED_BASE_URL = 'http://localhost:5000'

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

export default function HackathonRegistration() {
  const navigate = useNavigate()
  const { dark } = useTheme()
  const [successData, setSuccessData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [apiErrors, setApiErrors] = useState([])
  
  const [teamSize, setTeamSize] = useState(1);

  const schema = z.object({
    team_name: z.string().min(2, "Team name / Alias is required"),
    members: z.array(participantSchema).min(1).max(4)
  });

  const { register, control, handleSubmit, watch, setValue, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      team_name: '',
      members: [{ name: '', registration_number: '', email: '', mobile: '' }]
    }
  })

  const { fields, replace } = useFieldArray({ control, name: 'members' })
  const membersWatch = watch('members')
  const teamNameWatch = watch('team_name')

  // Listen for team size changes and dynamically alter the boxes array
  useEffect(() => {
    const currentMembers = watch('members');
    const newMembers = [];
    for (let i = 0; i < teamSize; i++) {
        newMembers.push(currentMembers[i] || { name: '', registration_number: '', email: '', mobile: '' });
    }
    replace(newMembers);
  }, [teamSize, replace]);

  // Pricing Matrix Configured for Hackathon
  let totalAmount = 99;
  if (teamSize === 1) totalAmount = 99;
  if (teamSize === 2) totalAmount = 169;
  if (teamSize === 3) totalAmount = 249;
  if (teamSize === 4) totalAmount = 300;

  // Real-time Duplicate Guard Checker
  useEffect(() => {
    const timeoutId = setTimeout(async () => {
        const payload = {
            event_category: 'hackathon',
            team_name: teamNameWatch,
            emails: membersWatch.map(m => m.email).filter(e => e.includes('@')),
            registration_numbers: membersWatch.map(m => m.registration_number).filter(r => r.length > 4)
        };
        try {
            const res = await axios.post(`${PREFERRED_BASE_URL}/api/payment/check-availability`, payload);
            setApiErrors(res.data.errors || []);
        } catch (e) {
            console.error("Failed to check duplicates");
        }
    }, 700); // 700ms debounce
    return () => clearTimeout(timeoutId);
  }, [teamNameWatch, membersWatch]);

  const hasApiErrors = apiErrors.length > 0;

  const getFieldError = (field, index, subkey) => {
      // Find API errors
      if (field === 'team_name') {
          return apiErrors.find(e => e.field === 'team_name')?.message;
      }
      if (subkey === 'email') {
          return apiErrors.find(e => e.field === 'email' && e.value === membersWatch[index].email)?.message;
      }
      if (subkey === 'registration_number') {
          return apiErrors.find(e => e.field === 'registration_number' && e.value === membersWatch[index].registration_number)?.message;
      }
      return null;
  }

  const onSubmit = async (data) => {
    if (hasApiErrors) return;

    setLoading(true)
    const res = await loadRazorpayCore()
    if (!res) {
      alert("Razorpay SDK failed to load")
      setLoading(false)
      return
    }

    try {
      const initResp = await axios.post(`${PREFERRED_BASE_URL}/api/payment/initiate`, {
        event_category: 'hackathon',
        participation_type: teamSize === 1 ? 'Solo' : 'Squad',
        ...data
      })
      const { order_id, amount, team_code, key_id } = initResp.data

      const options = {
        key: key_id,
        amount: amount.toString(),
        currency: "INR",
        name: "Aurora 26",
        description: "Hackathon Registration",
        order_id: order_id,
        handler: async function (response) {
          try {
            const verifyResp = await axios.post(`${PREFERRED_BASE_URL}/api/payment/verify-instant`, {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature
            });
            if (verifyResp.data.success) {
               setSuccessData(verifyResp.data.team_code)
            }
          } catch (err) {
            alert("Payment signature verification failed. Contact support.")
          }
        },
        prefill: {
          name: data.members[0].name,
          email: data.members[0].email,
          contact: data.members[0].mobile
        },
        theme: { color: dark ? "#162E93" : "#355872" }
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();
    } catch (err) {
      console.error(err)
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
          <p className="mb-4" style={{ color: sub }}>Your hackathon registration is confirmed.</p>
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

        <h1 className="text-3xl sm:text-4xl font-black mb-2">Hackathon Registration</h1>
        <p className="mb-10 text-[15px]" style={{ color: sub }}>Select your team size. Bulk squads save massively!</p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          
          <div className="p-6 rounded-2xl" style={{ background: cardBg, border: `1px solid ${cardBdr}` }}>
            <h2 className="text-xl font-bold mb-4">Choose Team Size</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4 mb-6">
                {[
                    { count: 1, label: "Solo Play", icon: User, price: 99 },
                    { count: 2, label: "Duo", icon: Users, price: 169 },
                    { count: 3, label: "Trio", icon: Users, price: 249 },
                    { count: 4, label: "Full Squad", icon: Users, price: 300 }
                ].map(tier => (
                    <div 
                        key={tier.count} 
                        onClick={() => setTeamSize(tier.count)}
                        className={`p-4 rounded-2xl text-center cursor-pointer border-2 transition-all ${teamSize === tier.count ? 'border-blue-500 bg-blue-500/10 shadow-[0_0_20px_rgba(59,130,246,0.3)]' : 'border-transparent bg-black/10 hover:bg-black/20'}`}
                    >
                        <tier.icon className={`mx-auto mb-2 ${teamSize === tier.count ? 'text-blue-500' : 'opacity-50'}`} size={24} />
                        <div className="font-bold text-[14px]">{tier.label}</div>
                        <div className={`text-[12px] mt-1 ${teamSize === tier.count ? 'text-blue-400 font-bold' : 'opacity-50'}`}>₹{tier.price}</div>
                    </div>
                ))}
            </div>
            
            <div className="mt-4">
                <label className="block text-sm font-medium mb-1">{teamSize === 1 ? "Team Name / Alias *" : "Squad Name *"}</label>
                <div className="relative">
                    <input {...register('team_name')} className={`w-full p-3 rounded-lg bg-black/20 outline-none border focus:border-blue-500 text-white ${getFieldError('team_name') ? 'border-red-500' : 'border-transparent'}`} placeholder={teamSize === 1 ? "e.g. Lone Wolf" : "e.g. Protocol Breakers"} />
                    {getFieldError('team_name') && <AlertTriangle className="absolute right-3 top-3 text-red-500" size={18} />}
                </div>
                {errors.team_name && <p className="text-red-400 text-xs mt-1">{errors.team_name.message}</p>}
                {getFieldError('team_name') && <p className="text-red-400 text-xs mt-1 font-bold">This name is already registered!</p>}
            </div>
            {errors.members?.root && <p className="text-red-400 text-xs mt-2">{errors.members.root.message}</p>}
          </div>

          <div className="space-y-4">
            {fields.map((field, index) => (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} key={field.id} className="p-6 rounded-2xl relative" style={{ background: cardBg, border: `1px solid ${cardBdr}` }}>
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-lg">{index === 0 ? "Captain / Solo" : `Member ${index + 1}`}</h3>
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
                    {getFieldError('registration_number', index, 'registration_number') && <p className="text-red-400 text-xs mt-1 font-bold">Reg No taken!</p>}
                  </div>
                  <div>
                    <div className="relative">
                        <input {...register(`members.${index}.email`)} className={`w-full p-3 rounded-lg bg-black/20 outline-none border focus:border-blue-500 text-white ${getFieldError('email', index, 'email') ? 'border-red-500' : 'border-transparent'}`} placeholder="Email Address *" />
                        {getFieldError('email', index, 'email') && <AlertTriangle className="absolute right-3 top-3 text-red-500" size={18} />}
                    </div>
                    {errors.members?.[index]?.email && <p className="text-red-400 text-xs mt-1">{errors.members[index].email.message}</p>}
                    {getFieldError('email', index, 'email') && <p className="text-red-400 text-xs mt-1 font-bold">Email already registered!</p>}
                  </div>
                  <div>
                    <input {...register(`members.${index}.mobile`)} className="w-full p-3 rounded-lg bg-black/20 outline-none border border-transparent focus:border-blue-500 text-white" placeholder="10-digit Mobile *" />
                    {errors.members?.[index]?.mobile && <p className="text-red-400 text-xs mt-1">{errors.members[index].mobile.message}</p>}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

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
