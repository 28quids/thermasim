export interface Project {
  id: string
  title: string
  type: 'Part O' | 'TM52' | 'Both'
  buildingType: 'residential' | 'commercial'
  serviceType: 'part-o' | 'tm52' | 'both'
  category: string[] // Legacy field, kept for compatibility
  location: string
  date: string
  thumbnail: string
  featured: boolean
  shortDescription: string
  challenge: string
  solution: string
  results: string
  images: string[]
  stats: {
    units?: number
    area?: string
    timeline?: string
  }
}

export interface PortfolioData {
  projects: Project[]
}

export type ProjectCategory = 'all' | 'residential' | 'commercial'
