"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useTracker } from '@/context/TrackerContext'
import { IconTarget, IconScale, IconDeviceFloppy } from '@tabler/icons-react'

export default function Settings() {
  const { dailyTarget, setDailyTarget, addWeight, weightHistory } = useTracker()
  const [targetInput, setTargetInput] = useState(dailyTarget.toString())
  const [weightInput, setWeightInput] = useState(weightHistory.length > 0 ? weightHistory[weightHistory.length - 1].weight.toString() : '')
  const [saved, setSaved] = useState(false)

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    setDailyTarget(parseInt(targetInput) || 2000)
    if (weightInput) {
      addWeight(parseFloat(weightInput))
    }
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="min-h-screen bg-neutral-950 text-white p-8 pb-32">
      <motion.div 
        className="max-w-2xl mx-auto space-y-12"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <header>
          <h1 className="text-4xl font-bold tracking-tighter">Account Setup</h1>
          <p className="text-neutral-500 font-medium">Customize your health goals and baseline metrics.</p>
        </header>

        <form onSubmit={handleSave} className="space-y-8">
          <section className="bg-neutral-900/50 backdrop-blur-xl border border-white/5 p-8 rounded-[40px] space-y-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-blue-500/10 rounded-2xl">
                <IconTarget className="text-blue-500" size={24} />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">Calorie Target</h2>
                <p className="text-sm text-neutral-500">Set your daily goal for total energy intake.</p>
              </div>
            </div>
            <div className="relative">
              <input 
                type="number" 
                value={targetInput}
                onChange={(e) => setTargetInput(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-2xl font-bold focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all placeholder:text-neutral-700"
                placeholder="2000"
              />
              <span className="absolute right-6 top-1/2 -translate-y-1/2 text-neutral-600 font-bold uppercase tracking-widest text-xs">kcal / Day</span>
            </div>
          </section>

          <section className="bg-neutral-900/50 backdrop-blur-xl border border-white/5 p-8 rounded-[40px] space-y-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-purple-500/10 rounded-2xl">
                <IconScale className="text-purple-500" size={24} />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">Current Weight</h2>
                <p className="text-sm text-neutral-500">Update your weight to track progress on graphs.</p>
              </div>
            </div>
            <div className="relative">
              <input 
                type="number" 
                step="0.1"
                value={weightInput}
                onChange={(e) => setWeightInput(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-2xl font-bold focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all placeholder:text-neutral-700"
                placeholder="75.0"
              />
              <span className="absolute right-6 top-1/2 -translate-y-1/2 text-neutral-600 font-bold uppercase tracking-widest text-xs">Kilograms</span>
            </div>
          </section>

          <motion.button 
            type="submit"
            className={`w-full py-5 rounded-[2.5rem] font-bold text-lg flex items-center justify-center gap-3 transition-all shadow-2xl ${saved ? 'bg-green-500 text-white' : 'bg-white text-black hover:bg-neutral-200'}`}
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.98 }}
          >
            {saved ? (
              <>Done ✅</>
            ) : (
              <>
                <IconDeviceFloppy size={24} />
                Persist Configuration
              </>
            )}
          </motion.button>
        </form>
      </motion.div>
    </div>
  )
}
