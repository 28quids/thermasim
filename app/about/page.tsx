import { Metadata } from 'next'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import CTA from '@/components/sections/CTA'

export const metadata: Metadata = {
  title: 'About - Expert Part O Compliance Consultant | Thermasim',
  description: 'Learn about Thermasim - professional thermal compliance consultancy specializing in Part O and TM59 assessments using IESVE software.',
}

const qualifications = [
  {
    title: 'IESVE Expertise',
    description: 'Certified in Integrated Environmental Solutions Virtual Environment, the industry-leading software for dynamic thermal simulation.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25" />
      </svg>
    ),
  },
  {
    title: 'Building Regulations Knowledge',
    description: 'In-depth understanding of UK Building Regulations, particularly Part O overheating requirements and compliance pathways.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
      </svg>
    ),
  },
  {
    title: 'CIBSE Standards',
    description: 'Thorough knowledge of CIBSE TM59 methodology and best practices for overheating assessment in residential buildings.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
      </svg>
    ),
  },
  {
    title: 'MEP Background',
    description: 'Professional background in mechanical, electrical, and plumbing engineering with focus on sustainable building design.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z" />
      </svg>
    ),
  },
]

const differentiators = [
  {
    title: 'Fast Turnaround',
    description: 'Most projects completed within 1-2 weeks. Fast-track options available for urgent deadlines.',
  },
  {
    title: 'Clear Communication',
    description: 'No confusing jargon. We explain everything in plain English and keep you informed throughout the process.',
  },
  {
    title: 'Competitive Pricing',
    description: 'Transparent, fair pricing based on project complexity. No hidden fees or unexpected charges.',
  },
  {
    title: 'Expert Guidance',
    description: 'Years of experience with UK regulations. We know what Building Control expects and how to achieve compliance.',
  },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-white py-16 md:py-24">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              About Thermasim
            </h1>
            <p className="text-lg md:text-xl text-gray-600">
              Professional thermal compliance consultancy helping UK builders and developers
              navigate Part O regulations with confidence.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-12">
              {/* Professional Image Placeholder */}
              <div className="md:col-span-1">
                <div className="relative aspect-square bg-gradient-to-br from-primary-100 to-primary-200 rounded-xl overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-primary-300">
                      <svg className="w-24 h-24" fill="none" viewBox="0 0 24 24" strokeWidth="1" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="md:col-span-2 space-y-4">
                <h2 className="text-3xl font-bold text-primary mb-4">
                  Making Compliance Simple
                </h2>
                <p className="text-gray-700 text-lg leading-relaxed">
                  Thermasim was founded to help builders and developers navigate the complex world of thermal
                  compliance with confidence. When Part O regulations were introduced in 2022, many in the industry
                  were left confused about requirements and unclear on how to achieve compliance.
                </p>
                <p className="text-gray-700 text-lg leading-relaxed">
                  With a professional background in MEP engineering and extensive experience with IESVE thermal
                  modeling software, I recognized an opportunity to make the compliance process straightforward
                  and stress-free for developers who don't have in-house technical teams.
                </p>
                <p className="text-gray-700 text-lg leading-relaxed">
                  Today, Thermasim serves builders, developers, and architects across the UK, providing fast,
                  reliable Part O and TM59 assessments that help projects proceed smoothly through Building Control.
                  Our approach combines technical excellence with clear, jargon-free communication.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Qualifications */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">
              Qualifications & Expertise
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Professional expertise backed by industry-leading tools and in-depth regulatory knowledge
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {qualifications.map((qual) => (
              <Card key={qual.title} className="text-center">
                <div className="text-accent mb-4 flex justify-center">{qual.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{qual.title}</h3>
                <p className="text-sm text-gray-600">{qual.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">
              Why Choose Thermasim
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              What sets us apart in the thermal compliance industry
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {differentiators.map((diff) => (
              <Card key={diff.title} hover>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 bg-accent-50 rounded-lg flex items-center justify-center mr-4">
                    <svg className="w-6 h-6 text-accent" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{diff.title}</h3>
                    <p className="text-gray-600">{diff.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Tools & Software */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-primary mb-8 text-center">
              Professional Tools & Software
            </h2>
            <Card>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">IESVE Software</h3>
                  <p className="text-gray-700 mb-4">
                    We use Integrated Environmental Solutions Virtual Environment (IESVE), the industry-leading
                    software for dynamic thermal simulation and building performance analysis.
                  </p>
                  <p className="text-gray-700">
                    IESVE's sophisticated modeling capabilities allow us to accurately predict building performance
                    and demonstrate compliance with confidence.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Supporting Tools</h3>
                  <ul className="space-y-3">
                    {['AutoCAD - Technical drawing and plan analysis', 'Weather data libraries - UK-specific climate data', 'Building Control liaison - Direct communication with authorities', 'Documentation systems - Professional report generation'].map((tool) => (
                      <li key={tool} className="flex items-start">
                        <svg className="w-5 h-5 text-accent mr-2 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-gray-700">{tool}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTA
        title="Let's Work Together"
        description="Ready to get started on your Part O compliance assessment? Get in touch for a free consultation and quote."
        primaryButtonText="Get Free Quote"
      />
    </>
  )
}
