import { Link } from 'react-router-dom'
import { Calendar, Clock, CheckCircle2, Package, Star } from 'lucide-react'

const Orders = () => {
  const orders = [
    {
      id: 'ORD001',
      artist: {
        name: '林小雅',
        avatar: '3.jpg',
        rating: 4.9
      },
      service: '法式美甲',
      date: '2024-04-05',
      time: '14:00',
      status: 'completed',
      price: 168,
      rating: 5
    },
    {
      id: 'ORD002',
      artist: {
        name: '陈思思',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop',
        rating: 4.8
      },
      service: '卡通彩绘',
      date: '2024-04-02',
      time: '16:30',
      status: 'completed',
      price: 188,
      rating: 5
    },
    {
      id: 'ORD003',
      artist: {
        name: '张甜甜',
        avatar: 'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?w=200&h=200&fit=crop',
        rating: 4.9
      },
      service: '金属质感美甲',
      date: '2024-03-28',
      time: '10:00',
      status: 'pending',
      price: 198
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-600'
      case 'pending':
        return 'bg-yellow-100 text-yellow-600'
      case 'cancelled':
        return 'bg-red-100 text-red-600'
      default:
        return 'bg-gray-100 text-gray-600'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return '已完成'
      case 'pending':
        return '待确认'
      case 'cancelled':
        return '已取消'
      default:
        return '未知'
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-heading text-3xl font-bold text-pink-text">我的订单</h1>
        <Link to="/orders/new" className="text-primary hover:text-primary-dark font-medium cursor-pointer">
          查看全部 →
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <div className="glass rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center">
                <Package className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-pink-text-muted text-sm">总订单</p>
                <p className="text-2xl font-bold text-pink-text">12</p>
              </div>
            </div>
          </div>
        </div>

        <div className="glass rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-pink-text-muted text-sm">已完成</p>
                <p className="text-2xl font-bold text-pink-text">10</p>
              </div>
            </div>
          </div>
        </div>

        <div className="glass rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-yellow-600" />
              </div>
              <div>
                <p className="text-pink-text-muted text-sm">待确认</p>
                <p className="text-2xl font-bold text-pink-text">2</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {orders.map((order) => (
          <div key={order.id} className="glass rounded-2xl p-6 shadow-lg">
            <div className="flex flex-col sm:flex-row gap-6">
              {/* Artist Info */}
              <div className="flex items-center gap-4 flex-1">
                <img
                  src={order.artist.avatar}
                  alt={order.artist.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-pink-text">{order.artist.name}</h3>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                      <span className="text-sm font-medium">{order.artist.rating}</span>
                    </div>
                  </div>
                  <p className="text-pink-text-muted text-sm mb-2">{order.service}</p>
                  <div className="flex items-center gap-4 text-sm text-pink-text-muted">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{order.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{order.time}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Order Details */}
              <div className="flex items-center justify-between flex-1">
                <div className="text-right">
                  <div className="mb-2">
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                      {getStatusText(order.status)}
                    </span>
                  </div>
                  <p className="text-2xl font-bold text-primary">¥{order.price}</p>
                </div>

                <div className="flex gap-2">
                  {order.status === 'completed' && order.rating && (
                    <button className="px-4 py-2 bg-white border border-pink-border text-pink-text rounded-xl text-sm font-medium hover:bg-pink-bg transition-all cursor-pointer">
                      评价
                    </button>
                  )}
                  <button className="px-4 py-2 bg-white border border-pink-border text-pink-text rounded-xl text-sm font-medium hover:bg-pink-bg transition-all cursor-pointer">
                    查看详情
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Orders