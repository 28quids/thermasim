import Button from '@/components/ui/Button'
import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white py-16 md:py-24">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-accent-50 opacity-60" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary-100/20 to-transparent" />

      <div className="container-custom relative">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div>
            <div className="inline-block bg-primary-100 text-primary-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Serving Leeds & the UK
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-6 leading-tight">
              Thermal Compliance
              <span className="block text-accent">Made Simple</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8">
              Expert Part O compliance for residential buildings and TM52 assessments for commercial spaces.
              Fast turnaround, clear results, no confusing jargon.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button href="/contact" size="lg">
                Get a Free Quote
              </Button>
              <Button href="/services" variant="outline" size="lg">
                Our Services
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="mt-10 pt-8 border-t border-gray-200">
              <div className="grid grid-cols-3 gap-6">
                <div>
                  <div className="text-3xl font-bold text-primary">50+</div>
                  <div className="text-sm text-gray-600 mt-1">Projects</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary">1-2wks</div>
                  <div className="text-sm text-gray-600 mt-1">Turnaround</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary">100%</div>
                  <div className="text-sm text-gray-600 mt-1">Compliance</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Visual Element */}
          <div className="hidden md:block">
            <div className="relative">
              {/* Large decorative box */}
              <div className="bg-gradient-to-br from-primary to-primary-800 rounded-2xl p-8 shadow-2xl">
                <div className="text-white">
                  <div className="text-sm font-semibold text-primary-200 mb-2">QUICK FACTS</div>
                  <h3 className="text-2xl font-bold mb-6">Why Part O & TM52 Matter</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <div className="font-semibold">Required by Law</div>
                        <div className="text-sm text-primary-200">Part O mandatory for all new residential buildings since 2022</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <div className="font-semibold">BREEAM Essential</div>
                        <div className="text-sm text-primary-200">TM52 required for commercial building certifications</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <div className="font-semibold">Protect Occupants</div>
                        <div className="text-sm text-primary-200">Prevent overheating risks to health and wellbeing</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Accent decoration */}
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-accent rounded-2xl opacity-20 -z-10" />
              <div className="absolute -top-4 -left-4 w-32 h-32 bg-primary-200 rounded-full opacity-20 -z-10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
