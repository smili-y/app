import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Star, MapPin, Clock, MessageCircle, Heart, Share2 } from 'lucide-react'
import { mockArtists } from '../data/mockData'

const ArtistDetail = () => {
  const { id } = useParams<{ id: string }>()
  const artist = mockArtists.find(a => a.id === Number(id))

  if (!artist) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 text-center">
        <p className="text-pink-text-muted">美甲师信息未找到</p>
        <Link to="/" className="inline-block mt-4 text-primary hover:text-primary-dark cursor-pointer">
          返回首页
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back Button */}
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-pink-text-muted hover:text-pink-text mb-6 cursor-pointer"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>返回首页</span>
      </Link>

      {/* Artist Header */}
      <div className="glass rounded-3xl p-6 sm:p-8 mb-8 shadow-lg">
        <div className="flex flex-col sm:flex-row gap-6">
          {/* Avatar */}
          <div className="relative">
            <img
              src={artist.avatar}
              alt={artist.name}
              className="w-32 h-32 sm:w-40 sm:h-40 rounded-full object-cover border-4 border-white shadow-xl"
            />
            {artist.isAvailable && (
              <div className="absolute bottom-2 right-2 w-6 h-6 bg-green-500 rounded-full border-4 border-white" />
            )}
          </div>

          {/* Info */}
          <div className="flex-1">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h1 className="font-heading text-3xl sm:text-4xl font-bold text-pink-text mb-2">
                  {artist.name}
                </h1>
                <div className="flex items-center gap-4 flex-wrap">
                  <div className="flex items-center gap-1.5">
                    <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                    <span className="font-bold text-pink-text">{artist.rating}</span>
                    <span className="text-pink-text-muted">({artist.reviewCount}条评价)</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-pink-text-muted">
                    <MapPin className="w-5 h-5" />
                    <span>{artist.distance}km</span>
                  </div>
                  {artist.isAvailable ? (
                    <span className="px-3 py-1 bg-green-100 text-green-600 text-sm rounded-full font-medium">
                      可接单
                    </span>
                  ) : (
                    <span className="px-3 py-1 bg-gray-100 text-gray-500 text-sm rounded-full font-medium">
                      忙碌中
                    </span>
                  )}
                </div>
              </div>
              <div className="flex gap-2">
                <button className="p-2.5 rounded-full bg-white border border-pink-border hover:bg-pink-bg transition-all cursor-pointer">
                  <Heart className="w-5 h-5 text-pink-text-muted hover:text-primary" />
                </button>
                <button className="p-2.5 rounded-full bg-white border border-pink-border hover:bg-pink-bg transition-all cursor-pointer">
                  <Share2 className="w-5 h-5 text-pink-text-muted hover:text-primary" />
                </button>
              </div>
            </div>

            <p className="text-pink-text-muted mb-4 max-w-2xl">{artist.bio}</p>

            <div className="flex flex-wrap gap-2 mb-4">
              {artist.specialties.map((specialty) => (
                <span
                  key={specialty}
                  className="px-3 py-1.5 bg-primary/10 text-primary text-sm rounded-full font-medium"
                >
                  {specialty}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to={`/booking/${artist.id}`}
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-accent text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-all cursor-pointer"
              >
                <Clock className="w-5 h-5" />
                立即预约
              </Link>
              <button className="flex items-center gap-2 px-6 py-3 bg-white border border-pink-border text-pink-text rounded-full font-semibold hover:bg-pink-bg transition-all cursor-pointer">
                <MessageCircle className="w-5 h-5" />
                在线咨询
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Works Gallery */}
      <div className="mb-12">
        <h2 className="font-heading text-2xl font-semibold text-pink-text mb-6">作品集</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {artist.works.map((work) => (
            <div
              key={work.id}
              className="relative group cursor-pointer overflow-hidden rounded-2xl aspect-square"
            >
              <img
                src={work.imageUrl}
                alt={work.description}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white font-medium mb-1">{work.style}</p>
                <p className="text-white/80 text-sm">{work.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Services */}
      <div className="mb-12">
        <h2 className="font-heading text-2xl font-semibold text-pink-text mb-6">服务项目</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {artist.services.map((service) => (
            <div
              key={service.id}
              className="glass rounded-2xl p-5 hover:shadow-lg transition-shadow cursor-pointer"
            >
              <h3 className="font-heading text-lg font-semibold text-pink-text mb-2">
                {service.name}
              </h3>
              <p className="text-pink-text-muted text-sm mb-3">{service.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-primary">¥{service.price}</span>
                <div className="flex items-center gap-1 text-pink-text-muted text-sm">
                  <Clock className="w-4 h-4" />
                  <span>{service.duration}分钟</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reviews */}
      <div>
        <h2 className="font-heading text-2xl font-semibold text-pink-text mb-6">
          用户评价 <span className="text-pink-text-muted text-lg font-normal">({artist.reviewCount})</span>
        </h2>
        <div className="space-y-4">
          {artist.reviews.map((review) => (
            <div
              key={review.id}
              className="glass rounded-2xl p-6 shadow-sm"
            >
              <div className="flex items-start gap-4">
                <img
                  src={review.avatar}
                  alt={review.user}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h4 className="font-semibold text-pink-text">{review.user}</h4>
                      <div className="flex items-center gap-1.5 mt-1">
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < review.rating
                                  ? 'text-yellow-400 fill-yellow-400'
                                  : 'text-gray-200'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-xs text-pink-text-muted">{review.date}</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-pink-text-muted">{review.content}</p>
                  {review.images && review.images.length > 0 && (
                    <div className="flex gap-2 mt-3">
                      {review.images.map((img, idx) => (
                        <img
                          key={idx}
                          src={img}
                          alt="评价图片"
                          className="w-20 h-20 rounded-lg object-cover"
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ArtistDetail
