import fs from 'fs'
import path from 'path'
import { BlogPost, BlogPostMetadata } from '@/types/blog'

const blogDirectory = path.join(process.cwd(), 'content/blog')

export function getAllBlogPosts(): BlogPostMetadata[] {
  // Check if blog directory exists
  if (!fs.existsSync(blogDirectory)) {
    return []
  }

  const fileNames = fs.readdirSync(blogDirectory)
  const allPostsData = fileNames
    .filter((fileName) => fileName.endsWith('.md'))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, '')
      const fullPath = path.join(blogDirectory, fileName)
      const fileContents = fs.readFileSync(fullPath, 'utf8')

      // Parse frontmatter
      const frontmatterRegex = /^---\n([\s\S]*?)\n---/
      const match = fileContents.match(frontmatterRegex)

      if (!match) {
        return null
      }

      const frontmatter = match[1]
      const frontmatterLines = frontmatter.split('\n')
      const metadata: any = {}

      frontmatterLines.forEach((line) => {
        const [key, ...valueParts] = line.split(':')
        if (key && valueParts.length > 0) {
          const value = valueParts.join(':').trim()
          metadata[key.trim()] = value.replace(/^["']|["']$/g, '')
        }
      })

      return {
        slug,
        title: metadata.title || 'Untitled',
        excerpt: metadata.excerpt || '',
        date: metadata.date || '',
        readTime: metadata.readTime || '5 min read',
        featuredImage: metadata.featuredImage || '/images/blog/default.jpg',
      } as BlogPostMetadata
    })
    .filter((post): post is BlogPostMetadata => post !== null)

  // Sort by date (newest first)
  return allPostsData.sort((a, b) => {
    if (a.date < b.date) {
      return 1
    } else {
      return -1
    }
  })
}

export function getBlogPost(slug: string): BlogPost | null {
  try {
    const fullPath = path.join(blogDirectory, `${slug}.md`)
    const fileContents = fs.readFileSync(fullPath, 'utf8')

    // Parse frontmatter
    const frontmatterRegex = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/
    const match = fileContents.match(frontmatterRegex)

    if (!match) {
      return null
    }

    const frontmatter = match[1]
    const content = match[2]

    const frontmatterLines = frontmatter.split('\n')
    const metadata: any = {}

    frontmatterLines.forEach((line) => {
      const [key, ...valueParts] = line.split(':')
      if (key && valueParts.length > 0) {
        const value = valueParts.join(':').trim()
        metadata[key.trim()] = value.replace(/^["']|["']$/g, '')
      }
    })

    return {
      slug,
      title: metadata.title || 'Untitled',
      excerpt: metadata.excerpt || '',
      content: content.trim(),
      date: metadata.date || '',
      readTime: metadata.readTime || '5 min read',
      featuredImage: metadata.featuredImage || '/images/blog/default.jpg',
      author: {
        name: metadata.author || 'Thermasim Team',
        bio: metadata.authorBio || 'Expert thermal compliance consultants',
      },
      seo: {
        metaTitle: metadata.metaTitle || metadata.title || 'Untitled',
        metaDescription: metadata.metaDescription || metadata.excerpt || '',
        keywords: metadata.keywords ? metadata.keywords.split(',').map((k: string) => k.trim()) : [],
      },
    } as BlogPost
  } catch (error) {
    return null
  }
}
