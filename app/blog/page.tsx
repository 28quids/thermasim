import { Metadata } from 'next'
import Link from 'next/link'
import Card from '@/components/ui/Card'
import { getAllBlogPosts } from '@/lib/blog'

export const metadata: Metadata = {
  title: 'Blog - Thermal Compliance Insights & Resources | Thermasim',
  description: 'Expert insights on Part O compliance, TM59 assessments, TM52 thermal comfort, and building regulations. Learn about overheating regulations from thermal compliance specialists.',
}

export default function BlogPage() {
  const posts = getAllBlogPosts()

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-white py-16 md:py-24">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              Insights & Resources
            </h1>
            <p className="text-lg md:text-xl text-gray-600">
              Expert guidance on thermal compliance, building regulations, and overheating assessments.
              Stay informed about Part O, TM59, TM52, and industry best practices.
            </p>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          {posts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 mb-4">No blog posts yet. Check back soon for insights and resources!</p>
              <Link href="/" className="text-primary font-semibold hover:text-primary-700">
                Return to homepage
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {posts.map((post) => (
                <Link key={post.slug} href={`/blog/${post.slug}`}>
                  <Card hover className="h-full overflow-hidden p-0">
                    {/* Featured Image */}
                    <div className="relative h-48 bg-gradient-to-br from-primary-100 to-primary-200">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-primary-400">
                          <svg className="w-16 h-16" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                          </svg>
                        </div>
                      </div>
                    </div>

                    <div className="p-6">
                      {/* Date and Read Time */}
                      <div className="flex items-center text-sm text-gray-600 mb-3">
                        <time dateTime={post.date}>
                          {new Date(post.date).toLocaleDateString('en-GB', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric',
                          })}
                        </time>
                        <span className="mx-2">•</span>
                        <span>{post.readTime}</span>
                      </div>

                      <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                        {post.title}
                      </h3>

                      <p className="text-gray-600 mb-4 line-clamp-3">
                        {post.excerpt}
                      </p>

                      <span className="text-primary font-semibold hover:text-primary-800 inline-flex items-center text-sm">
                        Read More
                        <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                        </svg>
                      </span>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold text-primary mb-4">
            Need Help with Your Project?
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Whether it's Part O compliance or TM52 assessment, we're here to help.
            Get your free quote today.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-accent text-white px-8 py-3 rounded-lg font-semibold hover:bg-accent-700 transition-colors"
          >
            Get Free Quote
          </Link>
        </div>
      </section>
    </>
  )
}
