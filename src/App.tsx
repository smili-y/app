import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Home from './pages/Home'
import ArtistDetail from './pages/ArtistDetail'
import Booking from './pages/Booking'
import Orders from './pages/Orders'
import Profile from './pages/Profile'
import Favorites from './pages/Favorites'
import Search from './pages/Search'
import TrendingStyles from './pages/TrendingStyles'
import ChatWidget from './components/ChatWidget'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-pink-bg">
        <Sidebar />
        <div className="ml-20">
          <Navbar />
          <main className="pt-16 p-4 lg:p-8">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/artist/:id" element={<ArtistDetail />} />
              <Route path="/booking/:artistId" element={<Booking />} />
              <Route path="/orders" element={<Orders />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/favorites" element={<Favorites />} />
              <Route path="/search" element={<Search />} />
              <Route path="/trending" element={<TrendingStyles />} />
            </Routes>
          </main>
        </div>
        <ChatWidget />
      </div>
    </BrowserRouter>
  )
}

export default App
