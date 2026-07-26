"use client"

import { motion } from 'framer-motion'
import { useTracker } from '@/context/TrackerContext'
import { WeightGraph } from '@/components/ui/weight-graph'
import {
  IconFlame,
  IconBarbell,
  IconPlus,
  IconRun,
  IconBike,
  IconYoga,
  IconWalk,
  IconSwimming,
  IconBolt,
  IconCheck,
  IconPencil,
  IconActivity,
} from '@tabler/icons-react'
import { useState } from 'react'
import './Tracker.css'

const EXERCISE_PRESETS = [
  { name: 'Running', icon: IconRun, met: 9.8 },
  { name: 'Cycling', icon: IconBike, met: 7.5 },
  { name: 'HIIT', icon: IconBolt, met: 10.3 },
  { name: 'Yoga', icon: IconYoga, met: 2.5 },
  { name: 'Walking', icon: IconWalk, met: 3.5 },
  { name: 'Swimming', icon: IconSwimming, met: 8.0 },
  { name: 'Weight Training', icon: IconBarbell, met: 5.0 },
]

const INTENSITY_CONFIG = [
  { label: 'Low',    value: 'low'    as const, multiplier: 0.75, color: '#cccccc', bg: 'rgba(200,200,200,0.1)' },
  { label: 'Medium', value: 'medium' as const, multiplier: 1.00, color: '#e5e5e5', bg: 'rgba(229,229,229,0.15)' },
  { label: 'High',   value: 'high'   as const, multiplier: 1.35, color: '#ef4444', bg: 'rgba(239,68,68,0.2)' },
]

const ASSUMED_WEIGHT_KG = 70

export default function Tracker() {
  const {
    dailyCalories,
    dailyTarget,
    weightHistory,
    fitnessEntries,
    totalCaloriesBurned,
    netCalories,
    surplusCalories,
    addFitnessEntry,
  } = useTracker()

  const [selectedExercise, setSelectedExercise] = useState<typeof EXERCISE_PRESETS[0] | null>(null)
  const [customExercise, setCustomExercise] = useState('')
  const [duration, setDuration] = useState('30')
  const [intensity, setIntensity] = useState<'low' | 'medium' | 'high'>('medium')
  const [isLogging, setIsLogging] = useState(false)

  const isDeficit = netCalories <= dailyTarget
  const burnPercent = dailyCalories > 0
    ? Math.min((totalCaloriesBurned / dailyCalories) * 100, 100)
    : 0

  const estimatedBurn = (() => {
    if (!selectedExercise && !customExercise.trim()) return 0
    const met  = selectedExercise?.met ?? 5.0
    const mins = parseFloat(duration) || 0
    const mul  = INTENSITY_CONFIG.find(i => i.value === intensity)?.multiplier ?? 1.0
    return Math.round(met * ASSUMED_WEIGHT_KG * (mins / 60) * mul)
  })()

  const canAdd = !!(selectedExercise || customExercise.trim())

  const handleAddWorkout = async () => {
    const name = selectedExercise?.name || customExercise.trim()
    if (!name || estimatedBurn <= 0) return
    setIsLogging(true)
    await addFitnessEntry({
      exercise_name: name,
      duration_minutes: parseFloat(duration) || 30,
      calories_burned: estimatedBurn,
      intensity,
    })
    setSelectedExercise(null)
    setCustomExercise('')
    setDuration('30')
    setIntensity('medium')
    setIsLogging(false)
  }

  return (
    <div className="tracker-page">
      <motion.div
        className="tracker-inner"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <header className="tracker-header">
          <h1>Fitness</h1>
          <p>Track workouts & burn calories</p>
        </header>

        <div className="tracker-hero-card">
          <div className="hero-top-section">
            <div>
              <div className="hero-burn-title">CALORIES BURNED TODAY</div>
              <div className="flex items-baseline mt-1">
                <span className="hero-burn-number">{totalCaloriesBurned}</span>
                <span className="hero-burn-unit">kcal</span>
              </div>
              <div className="hero-burn-sub">
                {fitnessEntries.length} workout{fitnessEntries.length !== 1 ? 's' : ''} logged
              </div>
            </div>

            <div className="hero-ring-container">
              <span className="hero-ring-percent">{Math.round(burnPercent)}%</span>
              <span className="hero-ring-label">burned</span>
            </div>
          </div>

          <div className="hero-divider" />

          <div className="hero-bottom-stats">
            <div className="hero-bottom-col">
              <span className="col-label">Consumed</span>
              <span className="col-val text-white">{dailyCalories}</span>
              <span className="col-unit">kcal</span>
            </div>
            <div className="hero-bottom-col">
              <span className="col-label">Burned</span>
              <span className="col-val text-white">-{totalCaloriesBurned}</span>
              <span className="col-unit">kcal</span>
            </div>
            <div className="hero-bottom-col">
              <span className="col-label">{isDeficit ? 'Deficit' : 'Net'}</span>
              <span
                className="col-val"
                style={{ color: '#ef4444' }}
              >
                {Math.abs(netCalories)}
              </span>
              <span className="col-unit">kcal</span>
            </div>
          </div>

          {isDeficit && totalCaloriesBurned > 0 ? (
            <div className="hero-status-banner deficit">
              <IconCheck size={16} color="#ef4444" />
              <span style={{ color: '#ef4444' }}>You're in a calorie deficit — great work!</span>
            </div>
          ) : !isDeficit && totalCaloriesBurned > 0 ? (
            <div className="hero-status-banner surplus">
              <IconFlame size={16} color="#cccccc" />
              <span>Burn {surplusCalories} more kcal to reach balance</span>
            </div>
          ) : null}
        </div>

        <div className="tracker-log-card">
          <div>
            <h2 className="card-title">Log a Workout</h2>
            <p className="card-sub">MET-based estimation at {ASSUMED_WEIGHT_KG}kg bodyweight</p>
          </div>

          <div>
            <span className="field-label">Quick Select</span>
            <div className="exercise-presets-grid">
              {EXERCISE_PRESETS.map((ex) => {
                const Icon = ex.icon
                const isSelected = selectedExercise?.name === ex.name
                return (
                  <button
                    key={ex.name}
                    className={`preset-pill ${isSelected ? 'active' : ''}`}
                    onClick={() => {
                      setSelectedExercise(isSelected ? null : ex)
                      setCustomExercise('')
                    }}
                  >
                    <Icon size={14} />
                    <span>{ex.name}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div>
            <div className="relative">
              <input
                type="text"
                placeholder="Or type a custom exercise..."
                value={customExercise}
                onChange={(e) => {
                  setCustomExercise(e.target.value)
                  setSelectedExercise(null)
                }}
                className="custom-input-box pl-10"
              />
              <IconPencil className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
            </div>
          </div>

          <div className="log-controls-card">
            <div className="controls-row">
              <div>
                <span className="field-label">Duration</span>
                <div className="control-field-box">
                  <input
                    type="number"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="control-field-input"
                    placeholder="30"
                  />
                  <span className="text-xs font-bold text-zinc-400">min</span>
                </div>
              </div>

              <div>
                <span className="field-label">Est. Burn</span>
                <div
                  className="control-field-box"
                  style={{
                    background: estimatedBurn > 0 ? 'rgba(255,255,255,0.05)' : '#18181b',
                    borderColor: estimatedBurn > 0 ? 'rgba(255,255,255,0.2)' : '#27272a',
                  }}
                >
                  <span
                    className="text-lg font-extrabold"
                    style={{ color: estimatedBurn > 0 ? '#ef4444' : '#71717a' }}
                  >
                    {estimatedBurn}
                  </span>
                  <span className="text-xs font-bold text-zinc-400">kcal</span>
                </div>
              </div>
            </div>

            <div>
              <span className="field-label">Intensity</span>
              <div className="intensity-grid">
                {INTENSITY_CONFIG.map((ic) => {
                  const isSelected = intensity === ic.value
                  return (
                    <button
                      key={ic.value}
                      className="intensity-pill-btn"
                      style={{
                        background: isSelected ? ic.bg : 'transparent',
                        borderColor: isSelected ? ic.color : '#27272a',
                        color: isSelected ? ic.color : '#71717a',
                      }}
                      onClick={() => setIntensity(ic.value)}
                    >
                      <span>{ic.label}</span>
                      {isSelected && (
                        <div
                          className="w-1.5 h-1.5 rounded-full mt-1"
                          style={{ background: ic.color }}
                        />
                      )}
                    </button>
                  )
                })}
              </div>
            </div>

            <button
              disabled={!canAdd || isLogging}
              onClick={handleAddWorkout}
              className="btn-log-action"
            >
              <IconPlus size={18} strokeWidth={2.5} />
              {isLogging ? 'Logging…' : 'Log Workout'}
            </button>
          </div>
        </div>

        {fitnessEntries.length > 0 && (
          <div className="tracker-workouts-card">
            <div className="workouts-card-header">
              <h2 className="text-xl font-bold text-white">Today's Workouts</h2>
              <div className="workouts-badge-pill">
                {fitnessEntries.length} logged
              </div>
            </div>

            <div className="space-y-2">
              {fitnessEntries.map((entry) => {
                const ic = INTENSITY_CONFIG.find(i => i.value === entry.intensity)
                const preset = EXERCISE_PRESETS.find(p => p.name === entry.exercise_name)
                const Icon = preset?.icon || IconActivity
                return (
                  <div key={entry.id} className="workout-item-card">
                    <div className="workout-item-inner">
                      <div className="flex items-center gap-3">
                        <div
                          className="workout-icon-box"
                          style={{ background: ic?.bg || 'rgba(239,68,68,0.15)' }}
                        >
                          <Icon size={22} color={ic?.color || '#ef4444'} />
                        </div>
                        <div>
                          <div className="workout-item-title">{entry.exercise_name}</div>
                          <div className="workout-item-sub">
                            <span>{entry.duration_minutes} min</span>
                            <span>·</span>
                            <span
                              className="intensity-tag"
                              style={{ background: ic?.bg, color: ic?.color }}
                            >
                              {entry.intensity}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <div className="workout-burn-val" style={{ color: '#ef4444' }}>-{entry.calories_burned}</div>
                        <div className="text-[10px] font-bold text-zinc-500 uppercase text-right">kcal</div>
                      </div>
                    </div>
                    <div
                      className="workout-bottom-bar"
                      style={{ background: ic?.color || '#ef4444' }}
                    />
                  </div>
                )
              })}
            </div>
          </div>
        )}

        <div className="tracker-hero-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-white">Weight History</h2>
            <div className="px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-bold text-zinc-400">
              Last 30 Days
            </div>
          </div>
          <WeightGraph data={weightHistory} />
        </div>
      </motion.div>
    </div>
  )
}
