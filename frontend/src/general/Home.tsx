"use client"

import { useEffect, useState, useRef } from 'react'
import axios from 'axios'
import { motion, AnimatePresence } from 'framer-motion'
import VideoCard from './VideoCard'
import { useSearch } from '@/context/SearchContext'
import { Progress } from '@/components/ui/progress'
import './Home.css'

interface FoodItem {
  _id: string
  name: string
  description: string
  instructions: string
  calories: number
  video?: string
}

const SAMPLE_FOODS: FoodItem[] = [
  {
    _id: 'sample1',
    name: 'Gourmet Salted Ribs',
    description: 'Premium pork ribs seasoned with sea salt and aromatic herbs, prepared for a slow-cook masterpiece.',
    instructions: '1. Rub the ribs with coarse sea salt and cracked black pepper.\n2. Add rosemary and thyme sprigs.\n3. Slow cook at 250°F for 4 hours until tender.\n4. Sear on high heat for 2 minutes to get a crispy crust.',
    calories: 850,
    video: 'https://ik.imagekit.io/cj00/17d8babc-ea86-4e00-8c87-d8fd0f5590ce13466478_1080_1920_30fps_CAtvraQF_.mp4?tr=orig'
  },
  {
    _id: 'sample2',
    name: 'Fresh Street Tacos',
    description: 'Authentic street-style tacos filled with seasoned meat, fresh cilantro, and a squeeze of lime—tasty and vibrant.',
    instructions: '1. Grill the corn tortillas until slightly charred.\n2. Prepare the filling with marinated steak and diced onions.\n3. Garnish with fresh cilantro and lime wedges.\n4. Serve with your favorite spicy salsa.',
    calories: 320,
    video: 'https://ik.imagekit.io/cj00/9b22a14a-c9ec-43cc-a488-f14718bdfc808448298-hd_1080_1920_24fps_hWJUc7J3m.mp4?tr=orig'
  },
  {
    _id: 'sample3',
    name: 'Butcher\'s Ribs Prep',
    description: 'A top-view showcase of high-quality raw pork ribs, perfectly trimmed and ready for the smoker.',
    instructions: '1. Source high-quality baby back ribs.\n2. Remove the membrane from the back.\n3. Apply a dry rub of paprika, brown sugar, and garlic powder.\n4. Set up your smoker for indirect heat.',
    calories: 720,
    video: 'https://ik.imagekit.io/cj00/557d7291-b970-484a-9486-06fb23b0a2067204663-uhd_2160_3840_24fps_hIlPT2s9e.mp4?tr=orig'
  }
]

export default function Home() {
  const [foods, setFoods] = useState<FoodItem[]>(SAMPLE_FOODS)
  const [loading, setLoading] = useState(true)
  const [loadProgress, setLoadProgress] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)
  const { searchQuery } = useSearch()

  useEffect(() => {
    const fetchFoods = async () => {
      let interval = setInterval(() => {
        setLoadProgress(prev => (prev < 90 ? prev + 10 : prev))
      }, 200)

      try {
        const response = await axios.get('/api/food')
        if (response.data.foods && response.data.foods.length > 0) {
          setFoods(response.data.foods)
        }
      } catch (error) {
        console.error("Fetch failure", error)
      } finally {
        clearInterval(interval)
        setLoadProgress(100)
        setTimeout(() => setLoading(false), 500)
      }
    }
    fetchFoods()
  }, [])

  const filteredFoods = foods.filter(food => {
    if (!searchQuery) return true
    const queryNum = parseInt(searchQuery)
    if (!isNaN(queryNum)) {
      return food.calories <= queryNum
    }
    return food.name.toLowerCase().includes(searchQuery.toLowerCase())
  }).sort((a, b) => {
    const queryNum = parseInt(searchQuery)
    if (!isNaN(queryNum)) {
      return Math.abs(a.calories - queryNum) - Math.abs(b.calories - queryNum)
    }
    return 0
  })

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-neutral-950 p-8 space-y-4">
        <p className="text-neutral-400 text-sm font-medium animate-pulse tracking-widest uppercase">Initializing Gourmet Feed</p>
        <Progress value={loadProgress} className="w-64 h-1" />
      </div>
    )
  }

  return (
    <motion.main 
      className="home-container" 
      ref={containerRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <AnimatePresence mode="popLayout">
        {filteredFoods.length > 0 ? (
          filteredFoods.map((food) => {
            const videoUrl = food.video?.startsWith('http') 
              ? food.video 
              : (food.video ? `http://localhost:3000/${food.video}` : null)

            return (
              <VideoCard
                key={food._id}
                videoUrl={videoUrl || ''} 
                name={food.name}
                description={food.description}
                instructions={food.instructions}
                calories={food.calories}
              />
            )
          })
        ) : (
          <div className="flex flex-col items-center justify-center h-screen text-neutral-500">
            <p className="text-lg">No dishes found under {searchQuery} calories</p>
          </div>
        )}
      </AnimatePresence>
    </motion.main>
  )
}