import { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getBlogPost, getAllBlogPosts } from '@/lib/blog'
import Button from '@/components/ui/Button'

interface BlogPostPageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateStaticParams() {
  const posts = getAllBlogPosts()
  return posts.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = getBlogPost(slug)

  if (!post) {
    return {
      title: 'Post Not Found',
    }
  }

  return {
    title: post.seo.metaTitle,
    description: post.seo.metaDescription,
    keywords: post.seo.keywords,
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params
  const post = getBlogPost(slug)

  if (!post) {
    notFound()
  }

  // Convert markdown to HTML (basic implementation)
  // For production, consider using a markdown library like 'marked' or 'remark'
  const contentHtml = post.content
    .split('\n\n')
    .map((paragraph) => {
      // Handle headings
      if (paragraph.startsWith('# ')) {
        return `<h1 class="text-3xl font-bold text-gray-900 mb-4 mt-8">${paragraph.substring(2)}</h1>`
      }
      if (paragraph.startsWith('## ')) {
        return `<h2 class="text-2xl font-bold text-gray-900 mb-3 mt-6">${paragraph.substring(3)}</h2>`
      }
      if (paragraph.startsWith('### ')) {
        return `<h3 class="text-xl font-bold text-gray-900 mb-2 mt-4">${paragraph.substring(4)}</h3>`
      }
      // Handle lists
      if (paragraph.startsWith('- ')) {
        const items = paragraph
          .split('\n')
          .map((line) => `<li class="mb-2">${line.substring(2)}</li>`)
          .join('')
        return `<ul class="list-disc pl-6 mb-4 space-y-2">${items}</ul>`
      }
      // Handle bold
      let processed = paragraph.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-gray-900">$1</strong>')
      // Handle italic
      processed = processed.replace(/\*(.*?)\*/g, '<em class="italic">$1</em>')
      // Regular paragraph
      return `<p class="text-gray-700 mb-4 leading-relaxed">${processed}</p>`
    })
    .join('')

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-white py-16 md:py-20">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            {/* Back Link */}
            <Link
              href="/blog"
              className="inline-flex items-center text-primary hover:text-primary-700 mb-6 font-medium"
            >
              <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
              </svg>
              Back to Blog
            </Link>

            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              {post.title}
            </h1>

            {/* Meta Info */}
            <div className="flex items-center text-gray-600 mb-6">
              <time dateTime={post.date}>
                {new Date(post.date).toLocaleDateString('en-GB', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </time>
              <span className="mx-3">•</span>
              <span>{post.readTime}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <article className="py-16 bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <div
              className="prose prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: contentHtml }}
            />

            {/* Author Bio */}
            <div className="mt-12 pt-8 border-t border-gray-200">
              <h3 className="text-lg font-bold text-gray-900 mb-2">About the Author</h3>
              <p className="text-gray-600">
                <strong>{post.author.name}</strong> - {post.author.bio}
              </p>
            </div>

            {/* CTA */}
            <div className="mt-12 bg-primary-50 rounded-lg p-8 text-center">
              <h3 className="text-2xl font-bold text-primary mb-3">
                Need Help with Part O Compliance or TM52 Assessment?
              </h3>
              <p className="text-gray-600 mb-6">
                Get expert thermal compliance support for your project. Fast turnaround, competitive pricing.
              </p>
              <Button href="/contact" size="lg">
                Get in Touch
              </Button>
            </div>

            {/* Share Buttons */}
            <div className="mt-8 flex items-center justify-center gap-4">
              <span className="text-gray-600 font-medium">Share this article:</span>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`https://thermasim.co.uk/blog/${post.slug}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:text-primary-700"
                aria-label="Share on LinkedIn"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
              <a
                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(`https://thermasim.co.uk/blog/${post.slug}`)}&text=${encodeURIComponent(post.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:text-primary-700"
                aria-label="Share on Twitter"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </article>

      {/* Back to Blog Link */}
      <section className="py-8 bg-gray-50">
        <div className="container-custom text-center">
          <Link
            href="/blog"
            className="inline-flex items-center text-primary hover:text-primary-700 font-semibold"
          >
            <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
            View All Articles
          </Link>
        </div>
      </section>
    </>
  )
}
