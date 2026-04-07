import { NailArtist } from '../types'

export const mockArtists: NailArtist[] = [
  {
    id: 1,
    name: '林小雅',
    avatar: '/3.jpg',
    rating: 4.9,
    reviewCount: 128,
    distance: 1.2,
    isAvailable: true,
    specialties: ['日式简约', '法式美甲', '渐变'],
    startingPrice: 168,
    bio: '5年美甲经验，擅长日式简约风格，注重细节与品质。曾获2023年城市美甲大赛银奖。',
    works: [
      { id: 1, imageUrl: '7.jpg', style: '日式简约', description: '樱花粉渐变' },
      { id: 2, imageUrl: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=400&h=400&fit=crop', style: '法式', description: '经典法式白边' },
      { id: 3, imageUrl: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=400&h=400&fit=crop', style: '渐变', description: '夕阳橙红渐变' },
    ],
    services: [
      { id: 1, name: '基础护理', description: '修形、死皮处理、基础护理', price: 68, duration: 30 },
      { id: 2, name: '纯色美甲', description: '单色涂抹，包含基础护理', price: 128, duration: 60 },
      { id: 3, name: '法式美甲', description: '经典法式白边，包含基础护理', price: 168, duration: 90 },
      { id: 4, name: '款式设计', description: '根据喜好设计款式', price: 268, duration: 120 },
    ],
    reviews: [
      { id: 1, user: '美美子', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop', rating: 5, date: '2024-03-28', content: '小雅美甲师技术很好，做的法式非常精致！下次还会找她。' },
      { id: 2, user: '橘子汽水', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=50&h=50&fit=crop', rating: 5, date: '2024-03-25', content: '上门服务很方便，准时到达，工具消毒很干净。' },
    ]
  },
  {
    id: 2,
    name: '陈思思',
    avatar: '/2.png',
    rating: 4.8,
    reviewCount: 95,
    distance: 2.5,
    isAvailable: true,
    specialties: ['韩式彩绘', '卡通', '3D立体'],
    startingPrice: 188,
    bio: '专注韩式彩绘6年，擅长卡通人物与3D立体造型，让指尖充满童趣。',
    works: [
      { id: 1, imageUrl: '/8.jpg', style: '卡通', description: '小熊维尼主题' },
      { id: 2, imageUrl: 'https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=400&h=400&fit=crop', style: '3D立体', description: '立体花朵造型' },
    ],
    services: [
      { id: 1, name: '基础护理', description: '修形、死皮处理、基础护理', price: 68, duration: 30 },
      { id: 2, name: '单色美甲', description: '单色涂抹，包含基础护理', price: 138, duration: 60 },
      { id: 3, name: '彩绘设计', description: '简单彩绘图案', price: 188, duration: 90 },
      { id: 4, name: '3D立体造型', description: '复杂立体造型', price: 328, duration: 150 },
    ],
    reviews: [
      { id: 1, user: '小甜甜', avatar: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=50&h=50&fit=crop', rating: 5, date: '2024-03-27', content: '做的卡通太可爱了！朋友都问我在哪里做的~' },
    ]
  },
  {
    id: 3,
    name: '王美丽',
    avatar: '/4.jpg',
    rating: 4.7,
    reviewCount: 76,
    distance: 3.8,
    isAvailable: false,
    specialties: ['中式风格', '古典纹样', '手绘'],
    startingPrice: 158,
    bio: '8年从业经验，擅长中式古典风格，将传统文化融入美甲艺术。',
    works: [
      { id: 1, imageUrl: '/10.jpg', style: '中式', description: '青花瓷纹样' },
      { id: 2, imageUrl: 'https://images.unsplash.com/photo-1583001931096-959e9a1a6223?w=400&h=400&fit=crop', style: '手绘', description: '梅花手绘' },
    ],
    services: [
      { id: 1, name: '基础护理', description: '修形、死皮处理、基础护理', price: 58, duration: 30 },
      { id: 2, name: '纯色美甲', description: '单色涂抹，包含基础护理', price: 118, duration: 60 },
      { id: 3, name: '中式手绘', description: '中式风格手绘', price: 158, duration: 90 },
    ],
    reviews: [
      { id: 1, user: '古典风', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop', rating: 4, date: '2024-03-26', content: '中式风格很有特色，但这次有点赶工，希望下次更细致。' },
    ]
  },
  {
    id: 4,
    name: '张甜甜',
    avatar: '/5.jpg',
    rating: 4.9,
    reviewCount: 156,
    distance: 0.8,
    isAvailable: true,
    specialties: ['欧美风', '暗黑系', '金属质感'],
    startingPrice: 198,
    bio: '专攻欧美风格5年，擅长金属质感与暗黑系设计，打造个性指尖。',
    works: [
      { id: 1, imageUrl: '/9.jpg', style: '金属', description: '银色金属质感' },
      { id: 2, imageUrl: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400&h=400&fit=crop', style: '暗黑', description: '黑金配色' },
    ],
    services: [
      { id: 1, name: '基础护理', description: '修形、死皮处理、基础护理', price: 78, duration: 30 },
      { id: 2, name: '纯色美甲', description: '单色涂抹，包含基础护理', price: 148, duration: 60 },
      { id: 3, name: '金属质感', description: '金属箔片设计', price: 198, duration: 120 },
      { id: 4, name: '复杂设计', description: '欧美风复杂设计', price: 298, duration: 150 },
    ],
    reviews: [
      { id: 1, user: '酷女孩', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50&h=50&fit=crop', rating: 5, date: '2024-03-28', content: '金属感超棒！很有个性，完全就是我想要的效果！' },
      { id: 2, user: '夜猫子', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=50&h=50&fit=crop', rating: 5, date: '2024-03-24', content: '甜甜姐姐人很好，会根据我的手型推荐款式。' },
    ]
  },
]
