import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './routes/AppRoutes'
import Navbar from './general/Navbar'
import { GlassFilter } from '@/components/ui/liquid-glass'
import { SearchProvider } from './context/SearchContext'
import { TrackerProvider } from './context/TrackerContext'

function App() {
  return (
    <BrowserRouter>
      <SearchProvider>
        <TrackerProvider>
          <GlassFilter />
          <Navbar />
          <AppRoutes />
        </TrackerProvider>
      </SearchProvider>
    </BrowserRouter>
  )
}

export default App
