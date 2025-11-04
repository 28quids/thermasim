import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy | Thermasim',
  description: 'Privacy policy for Thermasim - how we collect, use, and protect your personal information.',
}

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-primary-50 to-white py-16">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold text-primary mb-6">Privacy Policy</h1>
            <p className="text-gray-600">Last updated: November 2024</p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto prose prose-lg">
            <h2 className="text-2xl font-bold text-primary mb-4">Introduction</h2>
            <p className="text-gray-700 mb-6">
              Thermasim ("we", "our", "us") is committed to protecting your privacy. This Privacy Policy
              explains how we collect, use, disclose, and safeguard your information when you visit our
              website or use our services.
            </p>

            <h2 className="text-2xl font-bold text-primary mb-4 mt-8">Information We Collect</h2>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Personal Information</h3>
            <p className="text-gray-700 mb-4">
              When you contact us or request our services, we may collect the following personal information:
            </p>
            <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
              <li>Name and contact information (email address, phone number)</li>
              <li>Company name and job title</li>
              <li>Project details and specifications</li>
              <li>Any other information you choose to provide</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Automatically Collected Information</h3>
            <p className="text-gray-700 mb-4">
              When you visit our website, we may automatically collect certain information:
            </p>
            <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
              <li>Browser type and version</li>
              <li>Operating system</li>
              <li>IP address</li>
              <li>Pages visited and time spent on pages</li>
              <li>Referring website</li>
            </ul>

            <h2 className="text-2xl font-bold text-primary mb-4 mt-8">How We Use Your Information</h2>
            <p className="text-gray-700 mb-4">We use the information we collect to:</p>
            <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
              <li>Respond to your inquiries and provide quotes</li>
              <li>Deliver our thermal compliance services</li>
              <li>Communicate with you about your project</li>
              <li>Send you relevant information about our services (only with your consent)</li>
              <li>Improve our website and services</li>
              <li>Comply with legal obligations</li>
            </ul>

            <h2 className="text-2xl font-bold text-primary mb-4 mt-8">Data Sharing and Disclosure</h2>
            <p className="text-gray-700 mb-6">
              We do not sell, trade, or rent your personal information to third parties. We may share
              your information only in the following circumstances:
            </p>
            <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
              <li><strong>Service Providers:</strong> We may share information with trusted third-party service providers who assist us in operating our website or conducting our business (e.g., email service providers, cloud storage).</li>
              <li><strong>Legal Requirements:</strong> We may disclose your information if required by law or in response to valid requests by public authorities.</li>
              <li><strong>Business Transfers:</strong> In the event of a merger, acquisition, or sale of assets, your information may be transferred as part of that transaction.</li>
            </ul>

            <h2 className="text-2xl font-bold text-primary mb-4 mt-8">Data Retention</h2>
            <p className="text-gray-700 mb-6">
              We retain your personal information only for as long as necessary to fulfill the purposes
              outlined in this Privacy Policy, unless a longer retention period is required by law. Project-related
              information is typically retained for 6 years in accordance with UK business record-keeping requirements.
            </p>

            <h2 className="text-2xl font-bold text-primary mb-4 mt-8">Your Rights</h2>
            <p className="text-gray-700 mb-4">
              Under the UK General Data Protection Regulation (UK GDPR), you have the following rights:
            </p>
            <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
              <li><strong>Right to Access:</strong> You can request copies of your personal information.</li>
              <li><strong>Right to Rectification:</strong> You can request that we correct any inaccurate information.</li>
              <li><strong>Right to Erasure:</strong> You can request that we delete your personal information under certain conditions.</li>
              <li><strong>Right to Restrict Processing:</strong> You can request that we limit how we use your information.</li>
              <li><strong>Right to Data Portability:</strong> You can request that we transfer your information to another organization.</li>
              <li><strong>Right to Object:</strong> You can object to our processing of your personal information.</li>
            </ul>
            <p className="text-gray-700 mb-6">
              To exercise any of these rights, please contact us at info@thermasim.co.uk
            </p>

            <h2 className="text-2xl font-bold text-primary mb-4 mt-8">Cookies</h2>
            <p className="text-gray-700 mb-6">
              Our website may use cookies to enhance your browsing experience. Cookies are small text files
              stored on your device. You can control cookies through your browser settings. Please note that
              disabling cookies may affect the functionality of our website.
            </p>

            <h2 className="text-2xl font-bold text-primary mb-4 mt-8">Security</h2>
            <p className="text-gray-700 mb-6">
              We implement appropriate technical and organizational measures to protect your personal information
              against unauthorized access, alteration, disclosure, or destruction. However, no method of
              transmission over the internet is 100% secure, and we cannot guarantee absolute security.
            </p>

            <h2 className="text-2xl font-bold text-primary mb-4 mt-8">Third-Party Links</h2>
            <p className="text-gray-700 mb-6">
              Our website may contain links to third-party websites. We are not responsible for the privacy
              practices of these external sites. We encourage you to read the privacy policies of any
              third-party websites you visit.
            </p>

            <h2 className="text-2xl font-bold text-primary mb-4 mt-8">Children's Privacy</h2>
            <p className="text-gray-700 mb-6">
              Our services are not directed to individuals under the age of 16. We do not knowingly collect
              personal information from children. If you believe we have collected information from a child,
              please contact us immediately.
            </p>

            <h2 className="text-2xl font-bold text-primary mb-4 mt-8">Changes to This Privacy Policy</h2>
            <p className="text-gray-700 mb-6">
              We may update this Privacy Policy from time to time. Any changes will be posted on this page
              with an updated "Last updated" date. We encourage you to review this Privacy Policy periodically.
            </p>

            <h2 className="text-2xl font-bold text-primary mb-4 mt-8">Contact Us</h2>
            <p className="text-gray-700 mb-4">
              If you have any questions about this Privacy Policy or our data practices, please contact us:
            </p>
            <div className="bg-gray-50 rounded-lg p-6 mb-8">
              <p className="text-gray-700 mb-2">
                <strong>Email:</strong> <a href="mailto:info@thermasim.co.uk" className="text-primary hover:underline">info@thermasim.co.uk</a>
              </p>
              <p className="text-gray-700">
                <strong>Business Name:</strong> Thermasim
              </p>
            </div>

            <div className="bg-primary-50 border-l-4 border-primary rounded p-6 mt-8">
              <p className="text-gray-800">
                <strong>Your Consent:</strong> By using our website and services, you consent to this Privacy Policy
                and agree to its terms.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
