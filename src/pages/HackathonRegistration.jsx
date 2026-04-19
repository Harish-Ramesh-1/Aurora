import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, User, Users, CheckCircle } from 'lucide-react'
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

const schema = z.object({
  participation_type: z.enum(["Solo", "Squad"]),
  team_name: z.string().min(2, "Team name is required"),
  members: z.array(participantSchema).min(1).max(5)
}).refine(data => {
  if (data.participation_type === 'Squad' && data.members.length < 2) {
    return false;
  }
  return true;
}, {
  message: "Squads must have at least 2 members",
  path: ["members"]
});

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

  const basePrice = 99
  const totalAmount = participation_type === 'Solo' ? basePrice : basePrice * membersWatch.length

  useEffect(() => {
    if (participation_type === 'Solo') {
      if (fields.length > 1) {
        for (let i = fields.length - 1; i > 0; i--) remove(i)
      }
    } else if (participation_type === 'Squad' && fields.length < 2) {
      append({ name: '', registration_number: '', email: '', mobile: '' })
    }
  }, [participation_type])

  const onSubmit = async (data) => {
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
        <p className="mb-10 text-[15px]" style={{ color: sub }}>Register your squad or go solo. It's ₹99 per member.</p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="p-6 rounded-2xl" style={{ background: cardBg, border: `1px solid ${cardBdr}` }}>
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
                  <span className="font-bold">Squad</span>
                </div>
              </label>
            </div>
            
            <div className="mt-4">
              <label className="block text-sm font-medium mb-1">Team Name (Even solo requires this) *</label>
              <input {...register('team_name')} className="w-full p-3 rounded-lg bg-black/20 outline-none border border-transparent focus:border-blue-500 text-white" placeholder="e.g. Code Ninjas" />
              {errors.team_name && <p className="text-red-400 text-xs mt-1">{errors.team_name.message}</p>}
            </div>
            {errors.members?.root && <p className="text-red-400 text-xs mt-2">{errors.members.root.message}</p>}
          </div>

          <div className="space-y-4">
            {fields.map((field, index) => (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} key={field.id} className="p-6 rounded-2xl relative" style={{ background: cardBg, border: `1px solid ${cardBdr}` }}>
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-lg">{index === 0 ? "Team Leader" : `Member ${index + 1}`}</h3>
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
                    <input {...register(`members.${index}.registration_number`)} className="w-full p-3 rounded-lg bg-black/20 outline-none border border-transparent focus:border-blue-500 text-white" placeholder="Registration Number *" />
                    {errors.members?.[index]?.registration_number && <p className="text-red-400 text-xs mt-1">{errors.members[index].registration_number.message}</p>}
                  </div>
                  <div>
                    <input {...register(`members.${index}.email`)} className="w-full p-3 rounded-lg bg-black/20 outline-none border border-transparent focus:border-blue-500 text-white" placeholder="Email Address *" />
                    {errors.members?.[index]?.email && <p className="text-red-400 text-xs mt-1">{errors.members[index].email.message}</p>}
                  </div>
                  <div>
                    <input {...register(`members.${index}.mobile`)} className="w-full p-3 rounded-lg bg-black/20 outline-none border border-transparent focus:border-blue-500 text-white" placeholder="10-digit Mobile *" />
                    {errors.members?.[index]?.mobile && <p className="text-red-400 text-xs mt-1">{errors.members[index].mobile.message}</p>}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {participation_type === 'Squad' && fields.length < 5 && (
            <button type="button" onClick={() => append({ name: '', registration_number: '', email: '', mobile: '' })} className="w-full py-4 text-sm font-semibold rounded-2xl border-2 border-dashed border-blue-500/30 hover:border-blue-500/60 hover:bg-blue-500/10 transition-colors" style={{ color: heading }}>
              + Add Squad Member
            </button>
          )}

          <div className="sticky bottom-6 left-0 right-0 max-w-3xl mx-auto p-4 rounded-2xl flex justify-between items-center z-50 backdrop-blur-md shadow-2xl" style={{ background: dark ? 'rgba(26,25,83,0.8)' : 'rgba(255,255,255,0.9)', border: `1px solid ${cardBdr}` }}>
            <div>
              <span className="text-sm opacity-70">Total Amount:</span>
              <div className="text-2xl font-black">₹{totalAmount}</div>
            </div>
            <button type="submit" disabled={loading} className="px-8 py-3 rounded-xl font-bold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 transition">
              {loading ? "Processing..." : "Pay & Register"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
