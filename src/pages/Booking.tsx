import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Calendar, Clock, MapPin, CreditCard, CheckCircle2, ChevronRight } from 'lucide-react'
import { mockArtists } from '../data/mockData'

const Booking = () => {
  const { artistId } = useParams<{ artistId: string }>()
  const artist = mockArtists.find(a => a.id === Number(artistId))

  const [selectedService, setSelectedService] = useState<number | null>(null)
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [step, setStep] = useState<'service' | 'datetime' | 'confirm'>('service')

  // Generate next 7 days
  const dates = Array.from({ length: 7 }, (_, i) => {
    const date = new Date()
    date.setDate(date.getDate() + i + 1)
    return {
      value: date.toISOString().split('T')[0],
      label: `${date.getMonth() + 1}月${date.getDate()}日`,
      weekday: ['日', '一', '二', '三', '四', '五', '六'][date.getDay()]
    }
  })

  // Time slots
  const timeSlots = [
    '09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'
  ]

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

  const selectedServiceData = artist.services.find(s => s.id === selectedService)

  const handleServiceSelect = (serviceId: number) => {
    setSelectedService(serviceId)
    setStep('datetime')
  }

  const handleDateTimeConfirm = () => {
    if (selectedDate && selectedTime) {
      setStep('confirm')
    }
  }

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle booking submission
    alert('预约成功！美甲师将尽快与您联系。')
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <Link
        to={`/artist/${artist.id}`}
        className="inline-flex items-center gap-2 text-pink-text-muted hover:text-pink-text mb-6 cursor-pointer"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>返回美甲师详情</span>
      </Link>

      <h1 className="font-heading text-3xl font-bold text-pink-text mb-2">预约服务</h1>
      <p className="text-pink-text-muted mb-8">选择服务、时间与地址，完成预约</p>

      {/* Progress Steps */}
      <div className="flex items-center justify-between mb-8">
        {[
          { key: 'service', label: '选择服务' },
          { key: 'datetime', label: '选择时间' },
          { key: 'confirm', label: '确认预约' }
        ].map((item, index) => (
          <div key={item.key} className="flex items-center flex-1">
            <div className="flex flex-col items-center flex-1">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold mb-2 transition-all ${
                  step === item.key
                    ? 'bg-primary text-white shadow-lg scale-110'
                    : step === 'datetime' && item.key === 'service'
                    ? 'bg-primary text-white'
                    : step === 'confirm' && item.key !== 'confirm'
                    ? 'bg-primary text-white'
                    : 'bg-pink-bg text-pink-text-muted border-2 border-pink-border'
                }`}
              >
                {step === item.key || step === 'datetime' && item.key === 'service' || step === 'confirm' && item.key !== 'confirm' ? (
                  <CheckCircle2 className="w-5 h-5" />
                ) : (
                  index + 1
                )}
              </div>
              <span
                className={`text-sm font-medium ${
                  step === item.key ? 'text-primary' : 'text-pink-text-muted'
                }`}
              >
                {item.label}
              </span>
            </div>
            {index < 2 && (
              <div
                className={`flex-1 h-0.5 mx-2 transition-all ${
                  step === 'confirm' || (step === 'datetime' && item.key === 'service')
                    ? 'bg-primary'
                    : 'bg-pink-border'
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Step Content */}
      {step === 'service' && (
        <div className="space-y-4">
          <h2 className="font-heading text-xl font-semibold text-pink-text mb-4">选择服务项目</h2>
          {artist.services.map((service) => (
            <div
              key={service.id}
              onClick={() => handleServiceSelect(service.id)}
              className={`glass rounded-2xl p-5 cursor-pointer transition-all hover:shadow-lg hover:-translate-y-0.5 ${
                selectedService === service.id ? 'ring-2 ring-primary shadow-md' : ''
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="font-heading text-lg font-semibold text-pink-text mb-1">
                    {service.name}
                  </h3>
                  <p className="text-pink-text-muted text-sm mb-2">{service.description}</p>
                  <div className="flex items-center gap-2 text-pink-text-muted text-sm">
                    <Clock className="w-4 h-4" />
                    <span>{service.duration}分钟</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-primary">¥{service.price}</p>
                  <ChevronRight className="w-5 h-5 text-pink-text-muted ml-auto mt-2" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {step === 'datetime' && selectedServiceData && (
        <div>
          <div className="glass rounded-2xl p-6 mb-6 shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-heading text-lg font-semibold text-pink-text mb-1">
                  {selectedServiceData.name}
                </h3>
                <p className="text-pink-text-muted text-sm">{selectedServiceData.description}</p>
              </div>
              <p className="text-2xl font-bold text-primary">¥{selectedServiceData.price}</p>
            </div>
          </div>

          {/* Date Selection */}
          <div className="mb-8">
            <h2 className="font-heading text-xl font-semibold text-pink-text mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              选择日期
            </h2>
            <div className="grid grid-cols-4 sm:grid-cols-7 gap-3">
              {dates.map((date) => (
                <button
                  key={date.value}
                  onClick={() => setSelectedDate(date.value)}
                  className={`p-4 rounded-xl text-center transition-all cursor-pointer ${
                    selectedDate === date.value
                      ? 'bg-primary text-white shadow-lg'
                      : 'bg-white border border-pink-border hover:border-primary hover:bg-pink-bg'
                  }`}
                >
                  <p className="text-xs mb-1">{date.weekday}</p>
                  <p className="font-semibold">{date.label}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Time Selection */}
          <div className="mb-8">
            <h2 className="font-heading text-xl font-semibold text-pink-text mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5" />
              选择时间
            </h2>
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
              {timeSlots.map((time) => (
                <button
                  key={time}
                  onClick={() => setSelectedTime(time)}
                  className={`py-3 rounded-xl text-center transition-all cursor-pointer ${
                    selectedTime === time
                      ? 'bg-primary text-white shadow-lg'
                      : 'bg-white border border-pink-border hover:border-primary hover:bg-pink-bg'
                  }`}
                >
                  <p className="font-semibold">{time}</p>
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => setStep('service')}
            className="w-full py-3 mb-4 text-pink-text-muted hover:text-pink-text cursor-pointer"
          >
            ← 返回选择服务
          </button>
          <button
            onClick={handleDateTimeConfirm}
            disabled={!selectedDate || !selectedTime}
            className={`w-full py-4 rounded-xl font-semibold text-white transition-all cursor-pointer ${
              selectedDate && selectedTime
                ? 'bg-gradient-to-r from-primary to-accent shadow-lg hover:shadow-xl'
                : 'bg-gray-300 cursor-not-allowed'
            }`}
          >
            下一步
          </button>
        </div>
      )}

      {step === 'confirm' && selectedServiceData && selectedDate && selectedTime && (
        <form onSubmit={handleBookingSubmit} className="space-y-6">
          {/* Summary */}
          <div className="glass rounded-2xl p-6 shadow-md">
            <h2 className="font-heading text-xl font-semibold text-pink-text mb-4">预约信息</h2>

            {/* Artist Info */}
            <div className="flex items-center gap-4 pb-4 border-b border-pink-border mb-4">
              <img
                src={artist.avatar}
                alt={artist.name}
                className="w-14 h-14 rounded-full object-cover"
              />
              <div>
                <p className="font-semibold text-pink-text">{artist.name}</p>
                <p className="text-sm text-pink-text-muted">美甲师</p>
              </div>
            </div>

            {/* Service Info */}
            <div className="space-y-3 pb-4 border-b border-pink-border mb-4">
              <div className="flex justify-between">
                <span className="text-pink-text-muted">服务项目</span>
                <span className="font-medium text-pink-text">{selectedServiceData.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-pink-text-muted">服务时长</span>
                <span className="font-medium text-pink-text">{selectedServiceData.duration}分钟</span>
              </div>
              <div className="flex justify-between">
                <span className="text-pink-text-muted">服务价格</span>
                <span className="font-bold text-primary">¥{selectedServiceData.price}</span>
              </div>
            </div>

            {/* Time Info */}
            <div className="space-y-3 pb-4 border-b border-pink-border mb-4">
              <div className="flex justify-between">
                <span className="text-pink-text-muted flex items-center gap-2">
                  <Calendar className="w-4 h-4" /> 日期
                </span>
                <span className="font-medium text-pink-text">
                  {dates.find(d => d.value === selectedDate)?.label}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-pink-text-muted flex items-center gap-2">
                  <Clock className="w-4 h-4" /> 时间
                </span>
                <span className="font-medium text-pink-text">{selectedTime}</span>
              </div>
            </div>

            {/* Address Input */}
            <div className="space-y-3">
              <label className="flex items-center gap-2 text-pink-text-muted">
                <MapPin className="w-4 h-4" /> 服务地址
              </label>
              <input
                type="text"
                placeholder="请输入您的地址"
                required
                className="w-full px-4 py-3 bg-white/60 border border-pink-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 text-pink-text"
              />
              <input
                type="text"
                placeholder="联系电话"
                required
                className="w-full px-4 py-3 bg-white/60 border border-pink-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 text-pink-text"
              />
            </div>
          </div>

          {/* Payment Info */}
          <div className="glass rounded-2xl p-6 shadow-md">
            <h2 className="font-heading text-xl font-semibold text-pink-text mb-4 flex items-center gap-2">
              <CreditCard className="w-5 h-5" />
              支付方式
            </h2>
            <div className="space-y-3">
              <label className="flex items-center gap-3 p-4 border border-pink-border rounded-xl cursor-pointer hover:border-primary hover:bg-pink-bg transition-all">
                <input
                  type="radio"
                  name="payment"
                  value="wechat"
                  defaultChecked
                  className="w-5 h-5 text-primary focus:ring-primary"
                />
                <span className="flex-1 font-medium text-pink-text">微信支付</span>
              </label>
              <label className="flex items-center gap-3 p-4 border border-pink-border rounded-xl cursor-pointer hover:border-primary hover:bg-pink-bg transition-all">
                <input
                  type="radio"
                  name="payment"
                  value="alipay"
                  className="w-5 h-5 text-primary focus:ring-primary"
                />
                <span className="flex-1 font-medium text-pink-text">支付宝</span>
              </label>
            </div>
          </div>

          {/* Total */}
          <div className="glass rounded-2xl p-6 shadow-md">
            <div className="flex justify-between items-center">
              <span className="text-lg font-medium text-pink-text">订单总额</span>
              <span className="text-3xl font-bold text-primary">¥{selectedServiceData.price}</span>
            </div>
          </div>

          {/* Actions */}
          <button
            type="button"
            onClick={() => setStep('datetime')}
            className="w-full py-3 mb-4 text-pink-text-muted hover:text-pink-text cursor-pointer"
          >
            ← 返回选择时间
          </button>
          <button
            type="submit"
            className="w-full py-4 bg-gradient-to-r from-primary to-accent text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all cursor-pointer"
          >
            确认预约并支付
          </button>
        </form>
      )}
    </div>
  )
}

export default Booking
