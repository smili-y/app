import { useState } from 'react'
import { Search, Filter, MapPin, Star } from 'lucide-react'
import { mockArtists } from '../data/mockData'

const SearchPage = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedSpecialty, setSelectedSpecialty] = useState('all')
  const [sortBy, setSortBy] = useState('distance')

  const specialties = ['all', '日式简约', '韩式彩绘', '法式美甲', '欧美风', '中式风格']

  const filteredArtists = mockArtists
    .filter(artist => {
      const matchesSearch = artist.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           artist.specialties.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()))
      const matchesSpecialty = selectedSpecialty === 'all' || artist.specialties.includes(selectedSpecialty)
      return matchesSearch && matchesSpecialty
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return b.rating - a.rating
        case 'distance':
          return a.distance - b.distance
        case 'price':
          return a.startingPrice - b.startingPrice
        default:
          return 0
      }
    })

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="font-heading text-3xl font-bold text-pink-text mb-8">搜索美甲师</h1>

      {/* Search Bar */}
      <div className="glass rounded-2xl p-6 mb-8 shadow-lg">
        <div className="flex flex-col gap-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-pink-text-muted" />
            <input
              type="text"
              placeholder="搜索美甲师姓名、风格..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white/60 border border-pink-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 text-pink-text placeholder-pink-text-muted"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-pink-text" />
              <span className="text-pink-text font-medium">筛选条件</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {specialties.map((specialty) => (
                <button
                  key={specialty}
                  onClick={() => setSelectedSpecialty(specialty)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${
                    selectedSpecialty === specialty
                      ? 'bg-primary text-white'
                      : 'bg-white/60 text-pink-text hover:bg-white/80 border border-pink-border'
                  }`}
                >
                  {specialty === 'all' ? '全部' : specialty}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-pink-text font-medium">排序：</span>
            <div className="flex gap-2">
              <button
                onClick={() => setSortBy('distance')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${
                  sortBy === 'distance'
                    ? 'bg-primary text-white'
                    : 'bg-white/60 text-pink-text hover:bg-white/80 border border-pink-border'
                }`}
              >
                距离优先
              </button>
              <button
                onClick={() => setSortBy('rating')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${
                  sortBy === 'rating'
                    ? 'bg-primary text-white'
                    : 'bg-white/60 text-pink-text hover:bg-white/80 border border-pink-border'
                }`}
              >
                评分优先
              </button>
              <button
                onClick={() => setSortBy('price')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${
                  sortBy === 'price'
                    ? 'bg-primary text-white'
                    : 'bg-white/60 text-pink-text hover:bg-white/80 border border-pink-border'
                }`}
              >
                价格优先
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="mb-4 flex items-center justify-between">
        <p className="text-pink-text-muted">找到 {filteredArtists.length} 位美甲师</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredArtists.map((artist) => (
          <div
            key={artist.id}
            className="glass rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all cursor-pointer"
          >
            {/* Artist Header */}
            <div className="relative h-48 overflow-hidden">
              <img
                src={artist.works[0]?.imageUrl || '/placeholder.jpg'}
                alt={artist.name}
                className="w-full h-full object-cover"
              />
              {artist.isAvailable && (
                <div className="absolute top-3 right-3 bg-green-500 text-white text-xs px-3 py-1 rounded-full font-medium">
                  可预约
                </div>
              )}
            </div>

            {/* Artist Info */}
            <div className="p-5">
              <div className="flex items-start gap-3 mb-3">
                <img
                  src={artist.avatar}
                  alt={artist.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="font-heading text-lg font-semibold text-pink-text truncate">
                    {artist.name}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                      <span className="text-sm font-medium">{artist.rating}</span>
                    </div>
                    <span className="text-xs text-pink-text-muted">({artist.reviewCount})</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-sm text-pink-text-muted mb-3">
                <MapPin className="w-4 h-4" />
                <span>{artist.distance}km</span>
              </div>

              <div className="flex flex-wrap gap-1.5 mb-4">
                {artist.specialties.slice(0, 2).map((specialty) => (
                  <span
                    key={specialty}
                    className="px-2.5 py-1 bg-primary/10 text-primary text-xs rounded-full font-medium"
                  >
                    {specialty}
                  </span>
                ))}
                {artist.specialties.length > 2 && (
                  <span className="px-2.5 py-1 bg-pink-bg text-pink-text-muted text-xs rounded-full">
                    +{artist.specialties.length - 2}
                  </span>
                )}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-pink-border">
                <div>
                  <p className="text-xs text-pink-text-muted mb-1">起价</p>
                  <p className="text-lg font-bold text-primary">¥{artist.startingPrice}</p>
                </div>
                <button className="px-4 py-2 bg-gradient-to-r from-primary to-accent text-white rounded-full text-sm font-medium hover:shadow-lg transition-all">
                  预约
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredArtists.length === 0 && (
        <div className="text-center py-16">
          <Search className="w-16 h-16 text-pink-text-muted mx-auto mb-4" />
          <p className="text-xl text-pink-text-muted mb-2">没有找到匹配的美甲师</p>
          <p className="text-pink-text-muted">试试调整搜索条件或筛选条件</p>
        </div>
      )}
    </div>
  )
}

export default SearchPage