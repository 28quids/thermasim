export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  content: string
  date: string
  readTime: string
  featuredImage: string
  author: {
    name: string
    bio: string
  }
  seo: {
    metaTitle: string
    metaDescription: string
    keywords: string[]
  }
}

export interface BlogPostMetadata {
  slug: string
  title: string
  excerpt: string
  date: string
  readTime: string
  featuredImage: string
}
