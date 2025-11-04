import Card from '@/components/ui/Card'
import Link from 'next/link'

export default function ServicesOverview() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container-custom">
        <div className="max-w-3xl mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Thermal Compliance Services
          </h2>
          <p className="text-lg text-gray-600">
            Whether you're building residential homes or commercial spaces, we provide expert assessments
            to meet UK regulations and ensure occupant comfort.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Part O Card - Featured with dark background */}
          <Link href="/services#part-o">
            <div className="group bg-gradient-to-br from-primary to-primary-800 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 h-full">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
                  </svg>
                </div>
                <div className="flex-1">
                  <div className="inline-block bg-white/20 text-white px-3 py-1 rounded-full text-xs font-semibold mb-3">
                    Residential
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">
                    Part O Compliance
                  </h3>
                </div>
              </div>
              <p className="text-primary-100 mb-6 leading-relaxed">
                Required for all new residential buildings. We use TM59 dynamic thermal simulation
                to prove compliance with overheating regulations, ensuring Building Control approval.
              </p>
              <div className="flex items-center justify-between">
                <div className="text-white">
                  <div className="text-2xl font-bold">From £350</div>
                  <div className="text-sm text-primary-200">1-2 week turnaround</div>
                </div>
                <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center group-hover:scale-110 transition-transform">
                  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </div>
              </div>
            </div>
          </Link>

          {/* TM52 Card - Clean white background */}
          <Link href="/services#tm52">
            <Card hover className="h-full p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <svg className="w-7 h-7 text-accent" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
                  </svg>
                </div>
                <div className="flex-1">
                  <div className="inline-block bg-accent/10 text-accent px-3 py-1 rounded-full text-xs font-semibold mb-3">
                    Commercial
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    TM52 Assessment
                  </h3>
                </div>
              </div>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Thermal comfort analysis for offices, schools, and commercial buildings. Essential for
                BREEAM ratings, planning requirements, and demonstrating occupant comfort.
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-primary">From £400</div>
                  <div className="text-sm text-gray-600">1-3 week turnaround</div>
                </div>
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:scale-110 group-hover:bg-primary transition-all">
                  <svg className="w-5 h-5 text-primary group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </div>
              </div>
            </Card>
          </Link>
        </div>

        {/* Bottom Info Card */}
        <div className="bg-white border-2 border-primary-100 rounded-xl p-6 md:p-8">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="flex-shrink-0">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary-100 to-accent-100 flex items-center justify-center">
                <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
                </svg>
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                All Assessments Use IESVE Dynamic Simulation
              </h3>
              <p className="text-gray-600">
                We use industry-leading IESVE software for all our thermal modeling. This ensures accurate,
                reliable results that Building Control and planning authorities trust and accept.
              </p>
            </div>
            <Link
              href="/services"
              className="flex-shrink-0 inline-flex items-center gap-2 text-primary font-semibold hover:text-primary-700 transition-colors whitespace-nowrap"
            >
              View All Services
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
