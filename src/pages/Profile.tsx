import { useState } from 'react'
import { User, CreditCard, HelpCircle, LogOut, ChevronRight, Star, MapPin, Calendar, Shield, Bell } from 'lucide-react'

const Profile = () => {
  const [activeTab, setActiveTab] = useState<'profile' | 'settings' | 'security'>('profile')

  const profileData = {
    name: '张筱黎',
    phone: '138****5678',
    email: 'zhang****@example.com',
    level: 'VIP会员',
    joinDate: '2023-12-15',
    totalOrders: 12,
    totalSpent: 2388,
    points: 2388
  }

  const settings = [
    { icon: Bell, label: '消息通知', description: '管理推送通知设置' },
    { icon: CreditCard, label: '支付方式', description: '管理支付卡和账单地址' },
    { icon: MapPin, label: '地址管理', description: '管理收货和上门地址' },
    { icon: Calendar, label: '预约提醒', description: '设置预约提醒和日历同步' }
  ]

  const security = [
    { icon: Shield, label: '账号安全', description: '修改密码和双重验证' },
    { icon: User, label: '个人资料', description: '编辑个人信息和头像' },
    { icon: HelpCircle, label: '帮助中心', description: '常见问题和客服支持' }
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="font-heading text-3xl font-bold text-pink-text mb-8">个人中心</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="glass rounded-2xl p-6 shadow-lg">
            {/* Profile Card */}
            <div className="text-center mb-6">
              <div className="relative inline-block mb-4">
                <img
                  src="/19.jpg"
                  alt="用户头像"
                  className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg"
                />
                <button className="absolute bottom-0 right-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center shadow-md">
                  <ChevronRight className="w-4 h-4 text-white rotate-45" />
                </button>
              </div>
              <h2 className="font-heading text-xl font-semibold text-pink-text mb-1">
                {profileData.name}
              </h2>
              <p className="text-pink-text-muted text-sm mb-4">{profileData.level}</p>
              <div className="flex items-center justify-center gap-4 text-sm text-pink-text-muted">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  <span>超级会员</span>
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  <span>北京市</span>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center justify-between p-3 bg-primary/10 rounded-xl">
                <span className="text-pink-text-muted text-sm">累计消费</span>
                <span className="font-bold text-primary">¥{profileData.totalSpent}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-accent/10 rounded-xl">
                <span className="text-pink-text-muted text-sm">积分余额</span>
                <span className="font-bold text-accent">{profileData.points}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-pink-bg/50 rounded-xl">
                <span className="text-pink-text-muted text-sm">会员天数</span>
                <span className="font-bold text-pink-text">128天</span>
              </div>
            </div>

            {/* Logout Button */}
            <button className="w-full py-3 bg-red-50 text-red-600 rounded-xl font-medium hover:bg-red-100 transition-all cursor-pointer flex items-center justify-center gap-2">
              <LogOut className="w-5 h-5" />
              退出登录
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Tabs */}
          <div className="flex gap-4 mb-6 border-b border-pink-border">
            {[
              { key: 'profile', label: '个人资料' },
              { key: 'settings', label: '设置' },
              { key: 'security', label: '安全' }
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as any)}
                className={`pb-3 px-1 font-medium transition-all cursor-pointer ${
                  activeTab === tab.key
                    ? 'text-primary border-b-2 border-primary'
                    : 'text-pink-text-muted hover:text-pink-text'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          {activeTab === 'profile' && (
            <div className="space-y-4">
              <div className="glass rounded-2xl p-6 shadow-lg">
                <h3 className="font-heading text-lg font-semibold text-pink-text mb-4">基本信息</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between py-3 border-b border-pink-border">
                    <div>
                      <p className="text-pink-text-muted text-sm">手机号</p>
                      <p className="font-medium text-pink-text">{profileData.phone}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-pink-text-muted" />
                  </div>
                  <div className="flex items-center justify-between py-3 border-b border-pink-border">
                    <div>
                      <p className="text-pink-text-muted text-sm">邮箱</p>
                      <p className="font-medium text-pink-text">{profileData.email}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-pink-text-muted" />
                  </div>
                  <div className="flex items-center justify-between py-3 border-b border-pink-border">
                    <div>
                      <p className="text-pink-text-muted text-sm">注册时间</p>
                      <p className="font-medium text-pink-text">{profileData.joinDate}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-pink-text-muted" />
                  </div>
                </div>
              </div>

              <div className="glass rounded-2xl p-6 shadow-lg">
                <h3 className="font-heading text-lg font-semibold text-pink-text mb-4">消费统计</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-primary/10 rounded-xl">
                    <p className="text-2xl font-bold text-primary mb-1">{profileData.totalOrders}</p>
                    <p className="text-pink-text-muted text-sm">总订单数</p>
                  </div>
                  <div className="text-center p-4 bg-accent/10 rounded-xl">
                    <p className="text-2xl font-bold text-accent mb-1">{profileData.points}</p>
                    <p className="text-pink-text-muted text-sm">积分</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-4">
              {settings.map((setting, index) => (
                <div
                  key={index}
                  className="glass rounded-2xl p-6 shadow-lg cursor-pointer hover:shadow-lg transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-white/50 rounded-xl flex items-center justify-center">
                        <setting.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-medium text-pink-text">{setting.label}</h3>
                        <p className="text-sm text-pink-text-muted">{setting.description}</p>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-pink-text-muted" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-4">
              {security.map((item, index) => (
                <div
                  key={index}
                  className="glass rounded-2xl p-6 shadow-lg cursor-pointer hover:shadow-lg transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-white/50 rounded-xl flex items-center justify-center">
                        <item.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-medium text-pink-text">{item.label}</h3>
                        <p className="text-sm text-pink-text-muted">{item.description}</p>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-pink-text-muted" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Profile