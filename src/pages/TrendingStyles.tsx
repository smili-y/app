import { TrendingUp, Star, Users, Heart } from 'lucide-react'
import { useState } from 'react'

const TrendingStyles = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', name: '全部', icon: TrendingUp },
    { id: 'classic', name: '经典', icon: Star },
    { id: 'trendy', name: '热门', icon: Users },
    { id: 'elegant', name: '优雅', icon: Heart }
  ]

  const styles = [
    {
      id: 1,
      name: '法式美甲',
      category: 'classic',
      popularity: 95,
      growth: 12,
      image: '20.webp',
      description: '永恒的经典，简约而不简单',
      priceRange: '¥150-300',
      artistCount: 156
    },
    {
      id: 2,
      name: '日式简约',
      category: 'elegant',
      popularity: 88,
      growth: 18,
      image: '21.jpeg',
      description: '极简美学，东方韵味',
      priceRange: '¥120-250',
      artistCount: 128
    },
    {
      id: 3,
      name: '韩式彩绘',
      category: 'trendy',
      popularity: 92,
      growth: 25,
      image: '21.jpg',
      description: '可爱俏皮，少女心爆棚',
      priceRange: '¥180-350',
      artistCount: 89
    },
    {
      id: 4,
      name: '金属质感',
      category: 'trendy',
      popularity: 78,
      growth: 32,
      image: '22.jpg',
      description: '个性前卫，闪耀夺目',
      priceRange: '¥200-400',
      artistCount: 67
    },
    {
      id: 5,
      name: '渐变美甲',
      category: 'classic',
      popularity: 85,
      growth: 8,
      image: '23.jpg',
      description: '色彩过渡，如梦如幻',
      priceRange: '¥160-320',
      artistCount: 134
    },
    {
      id: 6,
      name: '中式风格',
      category: 'elegant',
      popularity: 72,
      growth: 15,
      image: '24.jpg',
      description: '传统文化，匠心独运',
      priceRange: '¥180-380',
      artistCount: 45
    }
  ]

  const filteredStyles = selectedCategory === 'all'
    ? styles
    : styles.filter(style => style.category === selectedCategory)

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="font-heading text-3xl font-bold text-pink-text mb-4">热门美甲风格</h1>
        <p className="text-pink-text-muted">发现当下最受欢迎的美甲趋势</p>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-3 mb-8">
        {categories.map((category) => {
          const Icon = category.icon
          return (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all cursor-pointer ${
                selectedCategory === category.id
                  ? 'bg-primary text-white shadow-lg'
                  : 'bg-white/60 text-pink-text hover:bg-white/80 border border-pink-border'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{category.name}</span>
            </button>
          )
        })}
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="glass rounded-2xl p-6 text-center">
          <div className="text-3xl font-bold text-primary mb-2">156</div>
          <p className="text-pink-text-muted">美甲师</p>
        </div>
        <div className="glass rounded-2xl p-6 text-center">
          <div className="text-3xl font-bold text-accent mb-2">89%</div>
          <p className="text-pink-text-muted">用户满意度</p>
        </div>
        <div className="glass rounded-2xl p-6 text-center">
          <div className="text-3xl font-bold text-primary mb-2">+18%</div>
          <p className="text-pink-text-muted">月增长</p>
        </div>
      </div>

      {/* Styles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredStyles.map((style) => (
          <div
            key={style.id}
            className="glass rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all cursor-pointer"
          >
            <div className="relative">
              <img
                src={style.image}
                alt={style.name}
                className="w-full h-48 object-cover"
              />
              <div className="absolute top-3 right-3 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
                <span className="font-bold">{style.popularity}%</span> 热度
              </div>
            </div>

            <div className="p-5">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-heading text-lg font-semibold text-pink-text">
                  {style.name}
                </h3>
                <div className="flex items-center gap-1 text-sm">
                  <TrendingUp className="w-4 h-4 text-green-500" />
                  <span className="text-green-500 font-medium">+{style.growth}%</span>
                </div>
              </div>

              <p className="text-pink-text-muted text-sm mb-4">{style.description}</p>

              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-pink-text">{style.priceRange}</span>
                <span className="text-sm text-pink-text-muted">{style.artistCount}位美甲师</span>
              </div>

              <div className="w-full bg-pink-bg rounded-full h-2 mb-2">
                <div
                  className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-500"
                  style={{ width: `${style.popularity}%` }}
                />
              </div>
              <p className="text-xs text-pink-text-muted text-center">受欢迎程度</p>
            </div>
          </div>
        ))}
      </div>

      {filteredStyles.length === 0 && (
        <div className="text-center py-16">
          <TrendingUp className="w-16 h-16 text-pink-text-muted mx-auto mb-4" />
          <p className="text-xl text-pink-text-muted">该分类下暂无数据</p>
        </div>
      )}
    </div>
  )
}

export default TrendingStyles