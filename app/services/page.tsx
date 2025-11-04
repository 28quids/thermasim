import { Metadata } from 'next'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import CTA from '@/components/sections/CTA'

export const metadata: Metadata = {
  title: 'Services - Part O Compliance & TM52 Assessments | Thermasim',
  description: 'Professional Part O compliance for residential buildings and TM52 assessments for commercial spaces. Expert thermal analysis using IESVE. Serving Leeds and the UK.',
}

const services = [
  {
    id: 'part-o',
    title: 'Part O Compliance for Residential Buildings',
    subtitle: 'Ensure your development meets overheating regulations',
    buildingType: 'Residential',
    description: 'Part O is the UK Building Regulation for overheating in new residential buildings. We use TM59 dynamic thermal simulation to prove compliance, providing you with a comprehensive assessment and clear path to regulatory approval.',
    whyItMatters: 'Required for all new residential developments in England since 2022. Without Part O compliance, your project cannot proceed through Building Control.',
    features: [
      'TM59 dynamic thermal simulation using IESVE',
      'Detailed overheating analysis for all habitable rooms',
      'Part O compliance report accepted by Building Control',
      'Mitigation strategies if compliance not initially achieved',
      'Design optimization recommendations',
      'Full technical support throughout approval process',
    ],
    timeline: '1-2 weeks',
    deliverables: [
      'Full Part O compliance report',
      'TM59 assessment results',
      'Room-by-room temperature analysis',
      'Compliance recommendations',
      'Supporting technical documentation',
    ],
    startingPrice: 'From £350',
  },
  {
    id: 'tm52',
    title: 'TM52 Overheating Assessment for Commercial Buildings',
    subtitle: 'Thermal comfort analysis for offices, schools, and commercial spaces',
    buildingType: 'Commercial',
    description: 'TM52 is the CIBSE methodology for assessing overheating risk in commercial buildings. Using dynamic thermal modeling, we evaluate occupant thermal comfort and provide evidence-based design recommendations for offices, schools, retail, and other non-residential spaces.',
    whyItMatters: 'Essential for BREEAM ratings, planning requirements, and demonstrating occupant comfort in commercial buildings. Increasingly required by local authorities and sustainability consultants.',
    features: [
      'TM52 thermal comfort assessment',
      'IESVE dynamic simulation modeling',
      'Occupancy and usage pattern analysis',
      'Detailed overheating risk reporting',
      'Design recommendations for compliance',
      'BREEAM evidence documentation',
    ],
    timeline: '1-3 weeks depending on complexity',
    deliverables: [
      'TM52 assessment report',
      'Thermal comfort analysis',
      'Hour-by-hour temperature data',
      'Pass/fail criteria evaluation',
      'Design improvement recommendations',
    ],
    startingPrice: 'From £400',
  },
]

const pricingTiers = [
  {
    name: 'Basic',
    price: '£250 - £400',
    description: 'Perfect for small residential projects',
    features: [
      'Up to 5 units',
      'Part O compliance report',
      'Email support',
      '2-week turnaround',
      'Single revision included',
    ],
    popular: false,
  },
  {
    name: 'Standard',
    price: '£400 - £600',
    description: 'Ideal for most developments',
    features: [
      '5-15 units',
      'Part O + TM59 if required',
      'Priority email support',
      '1-2 week turnaround',
      'Two revisions included',
      'Design consultation call',
    ],
    popular: true,
  },
  {
    name: 'Complex',
    price: '£600 - £800+',
    description: 'For larger or complex projects',
    features: [
      '15+ units or complex geometry',
      'Full thermal analysis suite',
      'Dedicated project support',
      'Fast-track available',
      'Unlimited revisions',
      'Ongoing design support',
    ],
    popular: false,
  },
]

const faqs = [
  {
    question: 'How long does a Part O assessment take?',
    answer: 'Most Part O assessments are completed within 1-2 weeks from receiving all necessary project information. We also offer fast-track services for urgent projects.',
  },
  {
    question: 'What information do you need from me?',
    answer: 'We need architectural drawings (floor plans, elevations, sections), glazing specifications, ventilation strategy, and any passive design measures. The more detail you provide, the faster we can complete the assessment.',
  },
  {
    question: 'Do you work with projects outside Leeds?',
    answer: 'Yes! We work with projects across the entire UK. All our work is conducted remotely, so your location doesn\'t matter.',
  },
  {
    question: 'What software do you use?',
    answer: 'We use IESVE (Integrated Environmental Solutions Virtual Environment), the industry-leading software for dynamic thermal simulation and building performance analysis.',
  },
  {
    question: 'Can you help if my project fails the initial assessment?',
    answer: 'Absolutely. We provide detailed recommendations for design modifications to achieve compliance. We\'ll work with you to find practical, cost-effective solutions.',
  },
  {
    question: 'Is the report suitable for Building Control?',
    answer: 'Yes, all our reports are fully compliant with UK Building Regulations and accepted by Building Control bodies across the UK.',
  },
  {
    question: 'Do you offer revisions?',
    answer: 'Yes, all packages include at least one revision. Additional revisions may be required if significant design changes occur.',
  },
  {
    question: 'What\'s the difference between Part O and TM59?',
    answer: 'Part O is the Building Regulation requirement, while TM59 is the CIBSE methodology used to assess overheating risk. TM59 is the standard method we use to prove Part O compliance for residential buildings.',
  },
  {
    question: 'Do you work with commercial buildings?',
    answer: 'Yes! We provide TM52 overheating assessments for offices, schools, retail spaces, and other commercial buildings. TM52 is often required for BREEAM compliance and planning conditions.',
  },
]

export default function ServicesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-white py-16 md:py-24">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              Our Services
            </h1>
            <p className="text-lg md:text-xl text-gray-600">
              Professional thermal compliance solutions using industry-leading IESVE software.
              Fast turnaround, competitive pricing, and expert support throughout your project.
            </p>
          </div>
        </div>
      </section>

      {/* Understanding the Methods Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-primary mb-8 text-center">
              Understanding the Methods
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <Card>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Part O & TM59
                </h3>
                <p className="text-gray-600 mb-3">
                  <strong className="text-primary">Part O</strong> is the building regulation.
                  <strong className="text-primary"> TM59</strong> is the proven methodology we use to demonstrate
                  compliance through dynamic thermal simulation.
                </p>
                <p className="text-sm text-gray-600">
                  Think of it this way: Part O sets the requirement, TM59 is how we prove you meet it.
                </p>
              </Card>
              <Card>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  TM52
                </h3>
                <p className="text-gray-600 mb-3">
                  <strong className="text-primary">CIBSE TM52</strong> provides overheating assessment criteria
                  for commercial buildings, ensuring occupant thermal comfort in offices, schools, and other
                  non-residential spaces.
                </p>
                <p className="text-sm text-gray-600">
                  Used for BREEAM compliance and planning requirements.
                </p>
              </Card>
            </div>
            <div className="text-center mt-6">
              <p className="text-gray-600">
                Want to learn more? Read our detailed guide:
                <a href="/blog/part-o-vs-tm59-explained" className="text-primary font-semibold hover:text-primary-700 ml-1">
                  Part O vs TM59 Explained
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Service Details */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">
              Detailed Service Information
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Everything you need to know about our thermal compliance assessments
            </p>
          </div>
          <div className="space-y-12">
            {services.map((service, index) => (
              <div key={service.id} id={service.id} className="scroll-mt-20">
                <Card className={`max-w-5xl mx-auto overflow-hidden ${
                  index === 0 ? 'border-l-4 border-l-primary shadow-xl' : 'border-l-4 border-l-accent shadow-xl'
                }`}>
                  {/* Service Header */}
                  <div className={`mb-6 pb-6 border-b-2 ${
                    index === 0 ? 'bg-gradient-to-r from-primary-50 to-transparent border-primary-200' : 'bg-gradient-to-r from-accent-50 to-transparent border-accent-200'
                  } -mx-6 -mt-6 px-6 pt-6`}>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className={`inline-block px-4 py-1.5 rounded-full text-sm font-bold mb-3 ${
                          index === 0 ? 'bg-primary text-white' : 'bg-accent text-white'
                        }`}>
                          {service.buildingType}
                        </div>
                        <h3 className="text-3xl font-bold text-gray-900 mb-2">
                          {service.title}
                        </h3>
                        <p className="text-lg text-gray-600">
                          {service.subtitle}
                        </p>
                      </div>
                      <div className={`hidden md:block w-16 h-16 rounded-2xl ${
                        index === 0 ? 'bg-primary/10' : 'bg-accent/10'
                      } flex items-center justify-center`}>
                        <svg className={`w-10 h-10 ${index === 0 ? 'text-primary' : 'text-accent'}`} fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                          {index === 0 ? (
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
                          ) : (
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
                          )}
                        </svg>
                      </div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <div className="mb-6">
                        <h4 className="font-semibold text-gray-900 mb-2">What It Is</h4>
                        <p className="text-gray-600">
                          {service.description}
                        </p>
                      </div>
                      <div className="mb-6 bg-accent-50 border-l-4 border-accent p-4 rounded">
                        <h4 className="font-semibold text-gray-900 mb-2">Why It Matters</h4>
                        <p className="text-gray-700 text-sm">
                          {service.whyItMatters}
                        </p>
                      </div>
                      <div className="mb-6">
                        <h4 className="font-semibold text-gray-900 mb-3">What's Included:</h4>
                        <ul className="space-y-2">
                          {service.features.map((feature, idx) => (
                            <li key={idx} className="flex items-start">
                              <svg className="w-5 h-5 text-accent mr-2 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                              </svg>
                              <span className="text-gray-700 text-sm">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div>
                      <div className="bg-primary-50 rounded-lg p-6 mb-4">
                        <div className="text-sm text-primary-700 font-medium mb-1">Typical Timeline</div>
                        <div className="text-lg font-semibold text-primary">{service.timeline}</div>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-6 mb-4">
                        <h4 className="font-semibold text-gray-900 mb-3">What You'll Receive:</h4>
                        <ul className="space-y-2">
                          {service.deliverables.map((item, idx) => (
                            <li key={idx} className="text-gray-700 text-sm flex items-start">
                              <span className="text-accent mr-2">•</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className={`rounded-lg p-6 text-white ${
                        index === 0 ? 'bg-gradient-to-br from-primary to-primary-800' : 'bg-gradient-to-br from-accent to-accent-700'
                      } shadow-lg`}>
                        <div className="text-sm font-medium mb-1 opacity-90">Starting Price</div>
                        <div className="text-3xl font-bold mb-4">
                          {service.startingPrice}
                        </div>
                        <Button href="/contact" className="w-full bg-white hover:bg-gray-50 text-gray-900 shadow-md hover:shadow-lg transition-all">
                          Request {service.id === 'part-o' ? 'Part O' : 'TM52'} Quote
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">
              Transparent Pricing
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Clear, competitive pricing based on project complexity. No hidden fees.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricingTiers.map((tier) => (
              <Card
                key={tier.name}
                className={`relative ${tier.popular ? 'ring-2 ring-accent shadow-lg' : ''}`}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </div>
                )}
                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{tier.name}</h3>
                  <div className="text-3xl font-bold text-primary mb-2">{tier.price}</div>
                  <p className="text-sm text-gray-600">{tier.description}</p>
                </div>
                <ul className="space-y-3 mb-6">
                  {tier.features.map((feature, index) => (
                    <li key={index} className="flex items-start text-sm">
                      <svg className="w-5 h-5 text-accent mr-2 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  href="/contact"
                  variant={tier.popular ? 'primary' : 'outline'}
                  className="w-full"
                >
                  Get Started
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-primary mb-12 text-center">
              Frequently Asked Questions
            </h2>
            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <Card key={index}>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-gray-600">
                    {faq.answer}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTA
        title="Not Sure Which Service You Need?"
        description="Get in touch for a free consultation. We'll help you determine the right compliance solution for your project."
        primaryButtonText="Get Free Consultation"
      />
    </>
  )
}
