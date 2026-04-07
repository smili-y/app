import { Palette } from 'lucide-react'

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-20 right-0 z-30 glass-dark border-b border-pink-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Palette className="w-5 h-5 text-white" />
            </div>
            <span className="font-heading text-xl font-semibold text-pink-text">
              指上美学
            </span>
          </div>

          <div className="flex items-center gap-4">
            {/* 搜索框 */}
            <div className="hidden md:flex items-center gap-2">
              <div className="relative">
                <input
                  type="text"
                  placeholder="搜索美甲师、风格..."
                  className="w-64 px-4 py-2 bg-white/60 border border-pink-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 text-pink-text placeholder-pink-text-muted"
                />
              </div>
            </div>

            {/* 用户信息 */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-medium">张</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
