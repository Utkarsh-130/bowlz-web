"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'

interface WeightEntry {
  date: string
  weight: number
}

interface TrackerContextType {
  dailyCalories: number
  dailyTarget: number
  weightHistory: WeightEntry[]
  addCalories: (amount: number) => void
  addWeight: (weight: number) => void
  setDailyTarget: (target: number) => void
}

const TrackerContext = createContext<TrackerContextType | undefined>(undefined)

export function TrackerProvider({ children }: { children: ReactNode }) {
  const [dailyCalories, setDailyCalories] = useState(() => {
    const saved = localStorage.getItem('dailyCalories')
    const lastDate = localStorage.getItem('lastCalorieUpdate')
    const today = new Date().toDateString()
    
    if (lastDate !== today) {
      return 0
    }
    return saved ? parseInt(saved) : 0
  })

  const [dailyTarget, setDailyTargetState] = useState(() => {
    const saved = localStorage.getItem('dailyTarget')
    return saved ? parseInt(saved) : 2000
  })

  const [weightHistory, setWeightHistory] = useState<WeightEntry[]>(() => {
    const saved = localStorage.getItem('weightHistory')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('dailyCalories', dailyCalories.toString())
    localStorage.setItem('lastCalorieUpdate', new Date().toDateString())
  }, [dailyCalories])

  useEffect(() => {
    localStorage.setItem('dailyTarget', dailyTarget.toString())
  }, [dailyTarget])

  useEffect(() => {
    localStorage.setItem('weightHistory', JSON.stringify(weightHistory))
  }, [weightHistory])

  const addCalories = (amount: number) => {
    setDailyCalories(prev => prev + amount)
  }

  const addWeight = (weight: number) => {
    const today = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    setWeightHistory(prev => {
      const filtered = prev.filter(entry => entry.date !== today)
      return [...filtered, { date: today, weight }].sort((a, b) => 
        new Date(a.date).getTime() - new Date(b.date).getTime()
      )
    })
  }

  const setDailyTarget = (target: number) => {
    setDailyTargetState(target)
  }

  return (
    <TrackerContext.Provider value={{ 
      dailyCalories, 
      dailyTarget, 
      weightHistory, 
      addCalories, 
      addWeight, 
      setDailyTarget 
    }}>
      {children}
    </TrackerContext.Provider>
  )
}

export function useTracker() {
  const context = useContext(TrackerContext)
  if (context === undefined) {
    throw new Error('useTracker must be used within a TrackerProvider')
  }
  return context
}
