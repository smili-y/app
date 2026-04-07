import { Link } from 'react-router-dom'
import { Heart, Star, MapPin } from 'lucide-react'

const Favorites = () => {
  const favorites = [
    {
      id: 1,
      name: '林小雅',
      avatar: '/3.jpg',
      rating: 4.9,
      reviewCount: 128,
      distance: 1.2,
      specialties: ['日式简约', '法式美甲'],
      price: 168,
      isAvailable: true
    },
    {
      id: 2,
      name: '张甜甜',
      avatar: '/5.jpg',
      rating: 4.9,
      reviewCount: 156,
      distance: 0.8,
      specialties: ['欧美风', '金属质感'],
      price: 198,
      isAvailable: true
    }
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-heading text-3xl font-bold text-pink-text">我的收藏</h1>
        <p className="text-pink-text-muted">共 {favorites.length} 位收藏的美甲师</p>
      </div>

      <div className="space-y-4">
        {favorites.map((artist) => (
          <div key={artist.id} className="glass rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all cursor-pointer">
            <div className="flex items-center gap-6">
              {/* Avatar */}
              <img
                src={artist.avatar}
                alt={artist.name}
                className="w-20 h-20 rounded-full object-cover"
              />

              {/* Info */}
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-heading text-xl font-semibold text-pink-text">{artist.name}</h3>
                  {artist.isAvailable && (
                    <span className="px-3 py-1 bg-green-100 text-green-600 text-sm rounded-full">
                      可预约
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-4 text-sm text-pink-text-muted mb-3">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <span>{artist.rating} ({artist.reviewCount})</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>{artist.distance}km</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {artist.specialties.map((specialty) => (
                    <span
                      key={specialty}
                      className="px-3 py-1 bg-pink-bg text-pink-text text-sm rounded-full"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary">¥{artist.price} 起</span>
                  <Link
                    to={`/artist/${artist.id}`}
                    className="px-6 py-2 bg-gradient-to-r from-primary to-accent text-white rounded-full font-medium hover:shadow-lg transition-all"
                  >
                    查看详情
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {favorites.length === 0 && (
        <div className="text-center py-16">
          <Heart className="w-16 h-16 text-pink-text-muted mx-auto mb-4" />
          <p className="text-xl text-pink-text-muted mb-2">还没有收藏的美甲师</p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-full font-medium hover:bg-primary-dark transition-all"
          >
            去发现美甲师 →
          </Link>
        </div>
      )}
    </div>
  )
}

export default Favorites