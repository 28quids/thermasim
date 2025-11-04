import Link from 'next/link'
import Image from 'next/image'

const footerLinks = {
  quickLinks: [
    { name: 'Services', href: '/services' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'Blog', href: '/blog' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
    { name: 'Privacy Policy', href: '/privacy-policy' },
  ],
}

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Column 1: Brand */}
          <div>
            <div className="mb-4">
              <Image
                src="/images/logo/THERMAsim (600 x 180 px).svg"
                alt="Thermasim - Thermal Compliance Specialists"
                width={180}
                height={54}
                className="h-10 w-auto brightness-0 invert"
              />
            </div>
            <p className="text-sm mb-4">
              Professional Part O compliance assessments for residential buildings and TM52 thermal comfort assessments for commercial spaces. Serving Leeds and the UK.
            </p>
            {/* Social links can be added here */}
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Get in Touch</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="mailto:info@thermasim.co.uk"
                  className="hover:text-white transition-colors"
                >
                  info@thermasim.co.uk
                </a>
              </li>
              <li className="text-gray-400">
                Response time: Within 24 hours
              </li>
              <li className="text-gray-400 mt-4">
                Serving Leeds and the UK
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center">
          <p>
            &copy; {currentYear} Thermasim. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
