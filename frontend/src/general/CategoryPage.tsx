import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useSearch } from '@/context/SearchContext'
import './CategoryPage.css'

interface CategoryVideo {
  id: string
  title: string
  category: string
  description: string
  videoUrl: string
  tag: string
  calories: number
}

const SAMPLE_VIDEOS: CategoryVideo[] = [
  {
    id: '1',
    title: 'Gourmet Salted Ribs',
    category: 'Fast Food',
    description: 'Premium slow-cooked pork ribs with secret herb rub.',
    videoUrl: 'https://ik.imagekit.io/cj00/17d8babc-ea86-4e00-8c87-d8fd0f5590ce13466478_1080_1920_30fps_CAtvraQF_.mp4?tr=orig',
    tag: 'Must Try',
    calories: 850
  },
  {
    id: '2',
    title: 'Fresh Street Tacos',
    category: 'Fast Food',
    description: 'Authentic street tacos with lime and cilantro garnish.',
    videoUrl: 'https://ik.imagekit.io/cj00/9b22a14a-c9ec-43cc-a488-f14718bdfc808448298-hd_1080_1920_24fps_hWJUc7J3m.mp4?tr=orig',
    tag: 'Spicy',
    calories: 320
  },
  {
    id: '3',
    title: 'Butcher\'s Ribs Prep',
    category: 'Healthy',
    description: 'Behind the scenes at the local smokehouse.',
    videoUrl: 'https://ik.imagekit.io/cj00/557d7291-b970-484a-9486-06fb23b0a2067204663-uhd_2160_3840_24fps_hIlPT2s9e.mp4?tr=orig',
    tag: 'Premium',
    calories: 720
  },
  {
    id: '4',
    title: 'Avocado Summer Toast',
    category: 'Healthy',
    description: 'Light and refreshing morning start with organic seeds.',
    videoUrl: 'https://ik.imagekit.io/cj00/17d8babc-ea86-4e00-8c87-d8fd0f5590ce13466478_1080_1920_30fps_CAtvraQF_.mp4?tr=orig',
    tag: 'Vegan',
    calories: 250
  },
  {
    id: '5',
    title: 'Double Smash Burger',
    category: 'Fast Food',
    description: 'Juicy patties with extra melted cheddar and onions.',
    videoUrl: 'https://ik.imagekit.io/cj00/9b22a14a-c9ec-43cc-a488-f14718bdfc808448298-hd_1080_1920_24fps_hWJUc7J3m.mp4?tr=orig',
    tag: 'Classic',
    calories: 950
  },
  {
    id: '6',
    title: 'Rainbow Smoothie Bowl',
    category: 'Healthy',
    description: 'Frozen berries topped with granola and fresh fruits.',
    videoUrl: 'https://ik.imagekit.io/cj00/557d7291-b970-484a-9486-06fb23b0a2067204663-uhd_2160_3840_24fps_hIlPT2s9e.mp4?tr=orig',
    tag: 'Fit',
    calories: 310
  }
]

const CATEGORIES = [
  { id: 'All', icon: '🍷', label: 'All Selection', stickers: ['🥘', '🍱', '🥢'] },
  { id: 'Healthy', icon: '🥩', label: 'Healthy', stickers: ['🥗', '🥑', '🍎'] },
  { id: 'Fast Food', icon: '🌶️', label: 'Fast Food', stickers: ['🍔', '🍟', '🍕'] },
  { id: 'Desserts', icon: '🩸', label: 'Desserts', stickers: ['🍰', '🍦', '🍩'] }
]

const FloatingBlob = ({ color, size, top, left, delay }: any) => (
  <motion.div
    className="floating-blob"
    animate={{
      x: [0, 50, -30, 0],
      y: [0, -50, 40, 0],
      scale: [1, 1.1, 0.9, 1],
    }}
    transition={{
      duration: 10 + Math.random() * 5,
      repeat: Infinity,
      ease: "easeInOut",
      delay,
    }}
    style={{
      backgroundColor: color,
      width: size,
      height: size,
      top,
      left,
      filter: 'blur(80px)',
      opacity: 0.15,
      position: 'fixed',
      zIndex: -1,
      borderRadius: '50%',
    }}
  />
)

export default function CategoryPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const { searchQuery } = useSearch()
  
  const currentCategoryData = CATEGORIES.find(c => c.id === selectedCategory) || CATEGORIES[0]

  const filteredVideos = SAMPLE_VIDEOS.filter(video => {
    const categoryMatch = selectedCategory === 'All' || video.category === selectedCategory
    if (!categoryMatch) return false
    
    if (!searchQuery) return true
    const queryNum = parseInt(searchQuery)
    if (!isNaN(queryNum)) {
      return video.calories <= queryNum
    }
    return video.title.toLowerCase().includes(searchQuery.toLowerCase())
  }).sort((a, b) => {
    const queryNum = parseInt(searchQuery)
    if (!isNaN(queryNum)) {
      return Math.abs(a.calories - queryNum) - Math.abs(b.calories - queryNum)
    }
    return 0
  })

  return (
    <div className="category-page-container">
      <FloatingBlob color="#e63946" size={400} top="10%" left="-5%" delay={0} />
      <FloatingBlob color="#000" size={500} top="50%" left="70%" delay={2} />
      <FloatingBlob color="#e63946" size={300} top="80%" left="20%" delay={4} />

      <main className="category-main-content pb-32">
        <motion.section 
          className="category-hero-box"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 100, damping: 15 }}
        >
          <div className="hero-sticker-layer">
            {currentCategoryData.stickers.map((sticker, i) => (
              <motion.span
                key={sticker + i}
                className="hero-sticker"
                initial={{ opacity: 0, scale: 0, rotate: -45 }}
                animate={{ opacity: 0.3, scale: 1, rotate: Math.random() * 40 - 20 }}
                transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.5, opacity: 0.8, rotate: 0 }}
                style={{
                  top: `${20 + Math.random() * 60}%`,
                  left: `${10 + Math.random() * 80}%`,
                }}
              >
                {sticker}
              </motion.span>
            ))}
          </div>

          <motion.h1
            key={selectedCategory}
            initial={{ opacity: 0, y: 20, skewX: -10 }}
            animate={{ opacity: 1, y: 0, skewX: -5 }}
            transition={{ type: "spring", stiffness: 200, damping: 10 }}
            className="hero-title"
          >
            {selectedCategory}
          </motion.h1>
          <motion.p 
            className="hero-subtitle"
            key={selectedCategory + "sub"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Delicious {selectedCategory.toLowerCase()} vibes, exclusively for you.
          </motion.p>
        </motion.section>

        <motion.div 
          className="horizontal-filters"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          {CATEGORIES.map((cat) => (
            <motion.button 
              key={cat.id} 
              className={`fun-pill ${selectedCategory === cat.id ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat.id)}
              whileHover={{ scale: 1.1, translateY: -5 }}
              whileTap={{ scale: 0.9, translateY: 2 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <span className="pill-icon">{cat.icon}</span>
              <span className="pill-label">{cat.label}</span>
            </motion.button>
          ))}
        </motion.div>

        <motion.div 
          className="video-grid"
          layout
        >
          <AnimatePresence mode="popLayout">
            {filteredVideos.map((video) => (
              <motion.div 
                layout
                key={video.id}
                className="fun-video-card"
                initial={{ opacity: 0, scale: 0.8, rotateY: 10 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                exit={{ opacity: 0, scale: 0.8 }}
                whileHover={{ 
                  scale: 1.05, 
                  rotateZ: 1,
                  boxShadow: "0 25px 50px -12px rgba(230, 57, 70, 0.4)"
                }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
              >
                <div className="card-media-wrapper">
                  <video 
                    className="card-video-preview"
                    src={video.videoUrl}
                    muted
                    loop
                    onMouseOver={(e) => e.currentTarget.play()}
                    onMouseOut={(e) => {
                      e.currentTarget.pause()
                      e.currentTarget.currentTime = 0
                    }}
                  />
                  <motion.div 
                    className="card-badge-fun"
                    whileHover={{ scale: 1.2, rotate: 5 }}
                  >
                    {video.tag}
                  </motion.div>
                </div>
                
                <div className="card-info-box">
                  <h3 className="card-title-fun">{video.title}</h3>
                  <div className="card-meta-fun">
                    <span className="calorie-count">{video.calories} kcal</span>
                    <span className="action-dot"></span>
                    <span className="video-duration">Full HD</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {filteredVideos.length === 0 && (
            <div className="no-result-box col-span-full">
              <span className="empty-emoji">🙈</span>
              <p>Nothing here! Try another filter or search.</p>
            </div>
          )}
        </motion.div>
      </main>
    </div>
  )
}
