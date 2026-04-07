export interface NailArtist {
  id: number
  name: string
  avatar: string
  rating: number
  reviewCount: number
  distance: number
  isAvailable: boolean
  specialties: string[]
  startingPrice: number
  bio: string
  works: Work[]
  services: Service[]
  reviews: Review[]
}

export interface Work {
  id: number
  imageUrl: string
  style: string
  description: string
}

export interface Service {
  id: number
  name: string
  description: string
  price: number
  duration: number
}

export interface Review {
  id: number
  user: string
  avatar: string
  rating: number
  date: string
  content: string
  images?: string[]
}
