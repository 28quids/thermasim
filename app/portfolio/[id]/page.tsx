import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Metadata } from 'next'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import portfolioData from '@/data/projects.json'
import type { Project } from '@/types/portfolio'

const projects = portfolioData.projects as Project[]

interface Props {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const project = projects.find((p) => p.id === id)

  if (!project) {
    return {
      title: 'Project Not Found',
    }
  }

  return {
    title: `${project.title} - Case Study | Thermasim`,
    description: project.shortDescription,
  }
}

export default async function CaseStudyPage({ params }: Props) {
  const { id } = await params
  const project = projects.find((p) => p.id === id)

  if (!project) {
    notFound()
  }

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-white py-16">
        <div className="container-custom">
          <Link
            href="/portfolio"
            className="inline-flex items-center text-primary hover:text-primary-800 mb-6 font-medium"
          >
            <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
            Back to Portfolio
          </Link>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <div className="inline-block bg-accent text-white px-4 py-1 rounded-full text-sm font-semibold mb-4">
                {project.type}
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-primary mb-4">
                {project.title}
              </h1>
              <div className="flex items-center text-gray-600 mb-4">
                <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
                {project.location}
              </div>
            </div>

            {/* Project Details Sidebar */}
            <div>
              <Card className="bg-gray-50">
                <h3 className="font-semibold text-gray-900 mb-4">Project Details</h3>
                <dl className="space-y-3">
                  <div>
                    <dt className="text-sm text-gray-600">Service Type</dt>
                    <dd className="font-medium text-gray-900">{project.type}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-gray-600">Location</dt>
                    <dd className="font-medium text-gray-900">{project.location}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-gray-600">Completion Date</dt>
                    <dd className="font-medium text-gray-900">
                      {new Date(project.date).toLocaleDateString('en-GB', {
                        month: 'long',
                        year: 'numeric',
                      })}
                    </dd>
                  </div>
                  {project.stats.units && (
                    <div>
                      <dt className="text-sm text-gray-600">Units</dt>
                      <dd className="font-medium text-gray-900">{project.stats.units}</dd>
                    </div>
                  )}
                  {project.stats.area && (
                    <div>
                      <dt className="text-sm text-gray-600">Area</dt>
                      <dd className="font-medium text-gray-900">{project.stats.area}</dd>
                    </div>
                  )}
                  {project.stats.timeline && (
                    <div>
                      <dt className="text-sm text-gray-600">Timeline</dt>
                      <dd className="font-medium text-gray-900">{project.stats.timeline}</dd>
                    </div>
                  )}
                </dl>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Hero Image */}
      <section className="py-0">
        <div className="container-custom">
          <div className="relative h-96 bg-gradient-to-br from-primary-100 to-primary-200 rounded-xl overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-primary-300">
                <svg className="w-24 h-24" fill="none" viewBox="0 0 24 24" strokeWidth="1" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto space-y-12">
            {/* Challenge */}
            <div>
              <h2 className="text-2xl font-bold text-primary mb-4">The Challenge</h2>
              <p className="text-gray-700 text-lg leading-relaxed">{project.challenge}</p>
            </div>

            {/* Solution */}
            <div>
              <h2 className="text-2xl font-bold text-primary mb-4">Our Solution</h2>
              <p className="text-gray-700 text-lg leading-relaxed">{project.solution}</p>
            </div>

            {/* Results */}
            <div className="bg-accent-50 rounded-xl p-8">
              <h2 className="text-2xl font-bold text-primary mb-4">Results</h2>
              <p className="text-gray-700 text-lg leading-relaxed">{project.results}</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold text-primary mb-4">
            Need Similar Work Done?
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Get in touch to discuss your Part O compliance requirements.
            We'll provide a free quote within 24 hours.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/contact" size="lg">
              Get Free Quote
            </Button>
            <Button href="/portfolio" variant="outline" size="lg">
              View More Projects
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
