import { Link } from 'react-router-dom'
import { Star, MapPin, Clock, Search, Filter, Sparkles } from 'lucide-react'
import { mockArtists } from '../data/mockData'

const Home = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary-light to-accent p-8 sm:p-12 mb-8 shadow-xl">
        <div className="relative z-10">
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            指上美学
          </h1>
          <p className="text-white/90 text-lg sm:text-xl mb-6 max-w-xl">
            专业美甲师上门服务，让美丽触手可及
          </p>
          <div className="flex flex-wrap gap-3">
            <button className="bg-white text-primary px-6 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all cursor-pointer">
              立即预约
            </button>
            <button className="bg-white/20 text-white px-6 py-3 rounded-full font-semibold backdrop-blur-sm hover:bg-white/30 transition-all cursor-pointer">
              了解更多
            </button>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />
      </div>

      {/* Search Bar */}
      <div className="glass rounded-2xl p-4 mb-8 shadow-lg">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-pink-text-muted" />
            <input
              type="text"
              placeholder="搜索美甲师、风格或服务..."
              className="w-full pl-12 pr-4 py-3 bg-white/60 border border-pink-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 text-pink-text placeholder-pink-text-muted"
            />
          </div>
          <button className="flex items-center justify-center gap-2 px-6 py-3 bg-white/60 border border-pink-border rounded-xl hover:bg-white/80 transition-all cursor-pointer">
            <Filter className="w-5 h-5 text-pink-text" />
            <span className="font-medium text-pink-text">筛选</span>
          </button>
        </div>
      </div>

      {/* Quick Filters */}
      <div className="flex flex-wrap gap-3 mb-8">
        {['全部', '日式简约', '韩式彩绘', '法式美甲', '欧美风', '中式风格'].map((filter) => (
          <button
            key={filter}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${
              filter === '全部'
                ? 'bg-primary text-white shadow-md'
                : 'bg-white/60 text-pink-text hover:bg-white/80 border border-pink-border'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Popular Styles */}
      <div className="mb-12">
        <div className="flex items-center gap-2 mb-6">
          <Sparkles className="w-6 h-6 text-primary" />
          <h2 className="font-heading text-2xl font-semibold text-pink-text">热门风格</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {['日式简约', '韩式彩绘', '法式美甲', '渐变色', '3D立体', '手绘', '金属质感', '暗黑系'].map((style, index) => (
            <div
              key={style}
              className="relative group cursor-pointer overflow-hidden rounded-2xl aspect-[4/5]"
            >
              <img
                src={['/11.jpg', '/12.jpg', '/13.jpg', '/14.jpg', '/15.jpg', '/16.jpg', '/17.jpg', '/18.jpg'][index]}
                alt={style}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <p className="text-white font-medium text-center">{style}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Artists Section */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Star className="w-6 h-6 text-primary fill-primary" />
            <h2 className="font-heading text-2xl font-semibold text-pink-text">附近美甲师</h2>
          </div>
          <Link to="/" className="text-primary hover:text-primary-dark font-medium text-sm cursor-pointer">
            查看全部 →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {mockArtists.map((artist) => (
            <Link
              key={artist.id}
              to={`/artist/${artist.id}`}
              className="group cursor-pointer"
            >
              <div className="glass rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                {/* Artist Header */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={artist.works[0]?.imageUrl || 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400&h=300&fit=crop'}
                    alt={artist.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  {artist.isAvailable && (
                    <div className="absolute top-3 right-3 bg-green-500 text-white text-xs px-3 py-1 rounded-full font-medium shadow-md">
                      可接单
                    </div>
                  )}
                </div>

                {/* Artist Info */}
                <div className="p-5">
                  <div className="flex items-start gap-3 mb-3">
                    <img
                      src={artist.avatar}
                      alt={artist.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-md"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-heading text-lg font-semibold text-pink-text truncate">
                        {artist.name}
                      </h3>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                          <span className="text-sm font-medium text-pink-text">{artist.rating}</span>
                        </div>
                        <span className="text-xs text-pink-text-muted">({artist.reviewCount}条评价)</span>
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
                      <p className="text-lg font-bold text-primary">
                        ¥{artist.startingPrice}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-pink-text-muted">
                      <Clock className="w-4 h-4" />
                      <span>上门服务</span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="mt-16 glass rounded-3xl p-8 sm:p-12 text-center shadow-lg">
        <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-pink-text mb-4">
          成为我们的美甲师
        </h2>
        <p className="text-pink-text-muted mb-6 max-w-xl mx-auto">
          加入指上美学，让您的技艺触达更多客户，实现收入与自由的双丰收
        </p>
        <button className="bg-gradient-to-r from-primary to-accent text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all cursor-pointer">
          立即申请
        </button>
      </div>
    </div>
  )
}

export default Home
