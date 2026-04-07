import { NavLink, useLocation } from 'react-router-dom'
import {
  Home,
  Calendar,
  User,
  Search,
  Heart,
  Star,
  TrendingUp,
  Gift,
  Menu,
  X,
  Palette
} from 'lucide-react'
import { useState } from 'react'

const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const location = useLocation()

  const navItems = [
    {
      to: '/',
      label: '首页',
      icon: Home,
      description: '浏览美甲师和服务'
    },
    {
      to: '/orders',
      label: '我的订单',
      icon: Calendar,
      description: '查看预约和订单'
    },
    {
      to: '/profile',
      label: '个人中心',
      icon: User,
      description: '账户和设置'
    }
  ]

  const quickActions = [
    {
      to: '/search',
      label: '搜索美甲师',
      icon: Search,
      description: '快速查找'
    },
    {
      to: '/favorites',
      label: '我的收藏',
      icon: Heart,
      description: '收藏的美甲师'
    },
    {
      to: '/promotions',
      label: '优惠活动',
      icon: Gift,
      description: '最新优惠'
    }
  ]

  const analyticsItems = [
    {
      to: '/trending',
      label: '热门风格',
      icon: TrendingUp,
      description: '查看趋势'
    },
    {
      to: '/reviews',
      label: '评价管理',
      icon: Star,
      description: '用户反馈'
    }
  ]

  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === path
    }
    return location.pathname.startsWith(path)
  }

  return (
    <div className={`fixed top-0 left-0 h-full z-40 transition-all duration-300 ${
      isCollapsed ? 'w-20' : 'w-72'
    } bg-white shadow-xl border-r border-pink-border`}>
      {/* Sidebar Header */}
      <div className="flex items-center justify-between p-4 border-b border-pink-border">
        {!isCollapsed && (
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <Palette className="w-6 h-6 text-white" />
            </div>
            <span className="font-heading text-xl font-bold text-pink-text">
              指上美学
            </span>
          </div>
        )}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-2 hover:bg-pink-bg rounded-lg transition-all cursor-pointer"
        >
          {isCollapsed ? <Menu className="w-5 h-5 text-pink-text" /> : <X className="w-5 h-5 text-pink-text" />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="p-4">
        <div className="mb-8">
          <h3 className="text-xs font-semibold text-pink-text-muted uppercase tracking-wider mb-3 px-2">
            主要功能
          </h3>
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={`group flex items-center gap-3 px-3 py-3 rounded-xl transition-all cursor-pointer ${
                    isActive(item.to)
                      ? 'bg-primary text-white shadow-md'
                      : 'text-pink-text-muted hover:bg-pink-bg hover:text-pink-text'
                  }`}
                >
                  <item.icon className={`w-5 h-5 flex-shrink-0 ${
                    isActive(item.to) ? 'text-white' : 'text-pink-text-muted group-hover:text-pink-text'
                  }`} />
                  {!isCollapsed && (
                    <>
                      <span className="font-medium">{item.label}</span>
                      <p className="text-xs opacity-70 truncate">{item.description}</p>
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h3 className="text-xs font-semibold text-pink-text-muted uppercase tracking-wider mb-3 px-2">
            快捷操作
          </h3>
          <ul className="space-y-1">
            {quickActions.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={`group flex items-center gap-3 px-3 py-3 rounded-xl transition-all cursor-pointer ${
                    isActive(item.to)
                      ? 'bg-accent text-white'
                      : 'text-pink-text-muted hover:bg-pink-bg hover:text-pink-text'
                  }`}
                >
                  <item.icon className={`w-5 h-5 flex-shrink-0 ${
                    isActive(item.to) ? 'text-white' : 'text-pink-text-muted group-hover:text-pink-text'
                  }`} />
                  {!isCollapsed && (
                    <>
                      <span className="font-medium">{item.label}</span>
                      <p className="text-xs opacity-70 truncate">{item.description}</p>
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Analytics */}
        <div>
          <h3 className="text-xs font-semibold text-pink-text-muted uppercase tracking-wider mb-3 px-2">
            数据分析
          </h3>
          <ul className="space-y-1">
            {analyticsItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={`group flex items-center gap-3 px-3 py-3 rounded-xl transition-all cursor-pointer ${
                    isActive(item.to)
                      ? 'bg-accent text-white'
                      : 'text-pink-text-muted hover:bg-pink-bg hover:text-pink-text'
                  }`}
                >
                  <item.icon className={`w-5 h-5 flex-shrink-0 ${
                    isActive(item.to) ? 'text-white' : 'text-pink-text-muted group-hover:text-pink-text'
                  }`} />
                  {!isCollapsed && (
                    <>
                      <span className="font-medium">{item.label}</span>
                      <p className="text-xs opacity-70 truncate">{item.description}</p>
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* User Info (only when expanded) */}
        {!isCollapsed && (
          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-pink-bg">
            <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-pink-text text-sm">VIP会员</p>
                <p className="text-xs text-pink-text-muted">积分: 2,388</p>
              </div>
            </div>
          </div>
        )}
      </nav>
    </div>
  )
}

export default Sidebar