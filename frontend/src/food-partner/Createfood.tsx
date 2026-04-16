import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { motion, AnimatePresence } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import PageWrapper from '../components/ui/PageWrapper'
import './Createfood.css'
import '../shared.css'

const CATEGORIES = [ 'Healthy', 'Fast Food', 'Desserts']

export default function Createfood() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: 'Healthy',
    instructions: '',
    calories: '',
    video: null as File | null,
    videoUrl: ''
  })
  
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [authChecking, setAuthChecking] = useState(true)

  useEffect(() => {
   
    const checkAuth = async () => {
      try {
       
        setAuthChecking(false)
      } catch (err) {
        navigate('/partner-login')
      }
    }
    checkAuth()
  }, [navigate])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData(prev => ({ ...prev, video: e.target.files![0] }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    
    try {
      const data = new FormData()
      data.append('name', formData.name)
      data.append('description', formData.description)
      data.append('price', formData.price)
      data.append('category', formData.category)
      data.append('instructions', formData.instructions)
      data.append('calories', formData.calories)
      
      if (formData.video) {
        data.append('video', formData.video)
      } else if (formData.videoUrl) {
        data.append('video', formData.videoUrl)
      }

      const response = await axios.post('http://localhost:3000/api/food', data, {
        withCredentials: true,
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      })

      if (response.status === 201 || response.status === 200) {
        setSuccess(true)
        setFormData({
            name: '',
            description: '',
            price: '',
            category: 'Trending',
            instructions: '',
            calories: '',
            video: null,
            videoUrl: ''
        })
      }
    } catch (err: any) {
      console.error("Upload error:", err)
      if (err.response?.status === 401) {
        setError("Unauthorized. Redirecting to login...")
        setTimeout(() => navigate('/partner-login'), 1500)
      } else {
        setError(err.response?.data?.message || "Failed to upload food item. Please try again.")
      }
    } finally {
      setLoading(false)
    }
  }

  if (authChecking) {
    return <div className="loading-screen">Authenticating Partner...</div>
  }

  return (
    <PageWrapper>
      <main className="upload-container">
        <motion.div 
          className="glass-card upload-card"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <AnimatePresence>
            {success && (
              <motion.div 
                className="success-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="success-icon">✓</div>
                <h2>Gourmet Dish Added!</h2>
                <p>Your food item has been successfully listed.</p>
                <div className="flex gap-4 mt-8">
                    <button 
                        onClick={() => setSuccess(false)}
                        className="btn-primary"
                        style={{ width: 'auto', padding: '12px 24px' }}
                    >
                        Add Another
                    </button>
                    <Link to="/category" className="btn-secondary" style={{ 
                        marginTop: '0.5rem', 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center',
                        textDecoration: 'none',
                        color: 'white',
                        fontWeight: '600'
                    }}>
                        View Menu
                    </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="upload-header">
            <span className="id-badge">Catalogue Manager</span>
            <h1>Add New Dish</h1>
            <p>Enter the culinary details for your latest creation</p>
          </div>

          {error && (
            <motion.div 
              className="error-message"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              style={{ color: '#ff4d4d', marginBottom: '1.5rem', textAlign: 'center', fontSize: '0.9rem', background: 'rgba(255, 77, 77, 0.1)', padding: '10px', borderRadius: '8px' }}
            >
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="form-row split">
              <div className="form-group flex-[2]">
                <label htmlFor="name">Dish Title</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="e.g. Signature Truffle Risotto"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group flex-[1]">
                <label htmlFor="price">Price ($)</label>
                <input
                  type="number"
                  id="price"
                  name="price"
                  placeholder="0.00"
                  step="0.01"
                  value={formData.price}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-row split">
              <div className="form-group flex-[1]">
                <label htmlFor="category">Category</label>
                <select 
                  id="category" 
                  name="category" 
                  value={formData.category} 
                  onChange={handleChange}
                  className="w-full bg-neutral-800 border-white/10 rounded-lg p-3 text-white"
                >
                  {CATEGORIES.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div className="form-group flex-[1]">
                <label htmlFor="calories">Calories (kcal)</label>
                <input
                  type="number"
                  id="calories"
                  name="calories"
                  placeholder="0"
                  value={formData.calories}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="description">Gourmet Description</label>
              <textarea
                id="description"
                name="description"
                placeholder="Describe the flavors, textures, and ingredients..."
                value={formData.description}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
                <label htmlFor="video">Dish Showcase Video</label>
                <div className="video-input-toggle">
                  <input
                    type="file"
                    id="video"
                    name="video"
                    accept="video/*"
                    onChange={handleFileChange}
                    className="file-input"
                  />
                  <div className="text-center py-2 text-neutral-500 text-xs">OR</div>
                  <input
                    type="url"
                    id="videoUrl"
                    name="videoUrl"
                    placeholder="Enter video URL instead..."
                    value={formData.videoUrl}
                    onChange={handleChange}
                  />
                </div>
            </div>

            <div className="form-group">
              <label htmlFor="instructions">Preparation Ritual (Instructions)</label>
              <textarea
                id="instructions"
                name="instructions"
                placeholder="1. Step one...&#10;2. Step two..."
                value={formData.instructions}
                onChange={handleChange}
                required
                style={{ minHeight: '100px' }}
              />
            </div>

            <button 
              type="submit" 
              className="btn-primary submit-btn"
              disabled={loading}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  Uploading Masterpiece...
                </span>
              ) : "List This Gourmet Dish"}
            </button>
          </form>

          <div className="auth-footer">
            Logged in as Brand Partner. <button onClick={() => navigate('/partner-login')} className="text-primary hover:underline bg-transparent border-none p-0 cursor-pointer">Switch Account</button>
          </div>
        </motion.div>
      </main>
    </PageWrapper>
  )
}