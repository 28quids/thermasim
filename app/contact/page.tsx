import { Metadata } from 'next'
import Card from '@/components/ui/Card'
import ContactForm from '@/components/forms/ContactForm'

export const metadata: Metadata = {
  title: 'Contact Us - Get Your Free Quote | Thermasim',
  description: 'Contact Thermasim for Part O compliance assessments and TM59 overheating reports. Free quotes provided within 24 hours.',
}

const contactInfo = [
  {
    title: 'Email',
    value: 'info@thermasim.co.uk',
    href: 'mailto:info@thermasim.co.uk',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
      </svg>
    ),
  },
  {
    title: 'Response Time',
    value: 'Within 24 hours',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: 'Service Area',
    value: 'London & UK-wide',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
  },
]

const faqs = [
  {
    question: 'How quickly can you provide a quote?',
    answer: 'We typically provide quotes within 24 hours of receiving your project details. For urgent projects, we can often respond the same day.',
  },
  {
    question: 'What information do I need to provide?',
    answer: 'At minimum, we need: number of units/dwellings, approximate floor area, location, and project timeline. Architectural drawings help us provide a more accurate quote.',
  },
  {
    question: 'Do you charge for quotes?',
    answer: 'No, all quotes are completely free with no obligation. We only charge once you decide to proceed with the assessment.',
  },
  {
    question: 'Can I email drawings or documents?',
    answer: 'Yes! You can email drawings, plans, or specifications directly to info@thermasim.co.uk. We accept PDF, DWG, and most common file formats.',
  },
]

export default function ContactPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-white py-16 md:py-24">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              Get in Touch
            </h1>
            <p className="text-lg md:text-xl text-gray-600">
              Ready to start your Part O compliance assessment? Fill out the form below
              and we'll get back to you with a free quote within 24 hours.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-12 max-w-7xl mx-auto">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card>
                <h2 className="text-2xl font-bold text-primary mb-6">
                  Request a Free Quote
                </h2>
                <ContactForm />
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Contact Information */}
              <Card>
                <h3 className="text-xl font-bold text-gray-900 mb-6">
                  Contact Information
                </h3>
                <div className="space-y-4">
                  {contactInfo.map((item) => (
                    <div key={item.title} className="flex items-start">
                      <div className="flex-shrink-0 text-accent mr-3">{item.icon}</div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">{item.title}</div>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="text-primary hover:text-primary-800 hover:underline"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <div className="text-gray-600">{item.value}</div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Business Hours */}
              <Card className="bg-primary text-white">
                <h3 className="text-xl font-bold mb-4">Business Hours</h3>
                <div className="space-y-2 text-primary-50">
                  <div className="flex justify-between">
                    <span>Monday - Friday</span>
                    <span>9:00 - 18:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday</span>
                    <span>By appointment</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span>Closed</span>
                  </div>
                </div>
                <p className="text-sm text-primary-100 mt-4">
                  Email inquiries are answered within 24 hours on business days
                </p>
              </Card>

              {/* Direct Email CTA */}
              <Card className="bg-accent-50">
                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  Prefer to Email Directly?
                </h3>
                <p className="text-gray-700 mb-4">
                  You can email us directly with your project details and any relevant documents.
                </p>
                <a
                  href="mailto:info@thermasim.co.uk"
                  className="text-primary hover:text-primary-800 font-semibold inline-flex items-center"
                >
                  info@thermasim.co.uk
                  <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </a>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-primary mb-8 text-center">
              Common Questions
            </h2>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <Card key={index}>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-gray-600">{faq.answer}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
