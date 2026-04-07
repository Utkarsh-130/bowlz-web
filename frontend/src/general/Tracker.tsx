"use client"

import { motion } from 'framer-motion'
import { useTracker } from '@/context/TrackerContext'
import { WeightGraph } from '@/components/ui/weight-graph'
import { Progress } from '@/components/ui/progress'
import { IconFlame, IconScale, IconTarget } from '@tabler/icons-react'

export default function Tracker() {
  const { dailyCalories, dailyTarget, weightHistory } = useTracker()
  const caloriePercentage = Math.min((dailyCalories / dailyTarget) * 100, 100)
  const currentWeight = weightHistory.length > 0 ? weightHistory[weightHistory.length - 1].weight : '--'

  return (
    <div className="min-h-screen bg-neutral-950 text-white p-8 pb-32">
      <motion.div 
        className="max-w-4xl mx-auto space-y-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <header className="flex flex-col gap-2">
          <h1 className="text-4xl font-bold tracking-tighter">Your Progress</h1>
          <p className="text-neutral-500 font-medium tracking-wide">Tracking your journey to a balanced lifestyle.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div 
            className="bg-neutral-900/50 backdrop-blur-xl border border-white/5 p-6 rounded-3xl"
            whileHover={{ y: -5 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-orange-500/20 rounded-xl">
                <IconFlame className="text-orange-500" size={24} />
              </div>
              <span className="text-sm font-bold text-neutral-400 tracking-wider">CALORIES IN</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold">{dailyCalories}</span>
              <span className="text-neutral-500 font-medium">kcal</span>
            </div>
            <div className="mt-6 space-y-2">
              <Progress value={caloriePercentage} className="h-2 bg-white/5" />
              <div className="flex justify-between text-xs font-medium text-neutral-500 uppercase tracking-widest">
                <span>Consumed</span>
                <span>Target: {dailyTarget} kcal</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="bg-neutral-900/50 backdrop-blur-xl border border-white/5 p-6 rounded-3xl"
            whileHover={{ y: -5 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-purple-500/20 rounded-xl">
                <IconScale className="text-purple-500" size={24} />
              </div>
              <span className="text-sm font-bold text-neutral-400 tracking-wider">CURRENT WEIGHT</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold">{currentWeight}</span>
              <span className="text-neutral-500 font-medium">kg</span>
            </div>
            <p className="mt-6 text-xs text-neutral-500 uppercase tracking-widest font-medium">Auto-updated daily</p>
          </motion.div>

          <motion.div 
            className="bg-neutral-900/50 backdrop-blur-xl border border-white/5 p-6 rounded-3xl"
            whileHover={{ y: -5 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-blue-500/20 rounded-xl">
                <IconTarget className="text-blue-500" size={24} />
              </div>
              <span className="text-sm font-bold text-neutral-400 tracking-wider">DAILY GOAL</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold">{Math.round(caloriePercentage)}%</span>
            </div>
            <p className="mt-6 text-xs text-neutral-500 uppercase tracking-widest font-medium">Reached goal progress</p>
          </motion.div>
        </div>

        <section className="bg-neutral-900/50 backdrop-blur-xl border border-white/5 p-8 rounded-[40px]">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">Weight Metrics</h2>
            <div className="flex gap-2">
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 text-[10px] uppercase font-bold tracking-widest text-neutral-400 transition-all hover:bg-white/10 cursor-pointer">Last 30 Days</div>
            </div>
          </div>
          <WeightGraph data={weightHistory} />
        </section>
      </motion.div>
    </div>
  )
}
