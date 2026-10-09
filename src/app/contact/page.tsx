import { Metadata } from 'next'
import ContactForm from './components/ContactForm'
import ContactDetails from './components/ContactDetails'
import GoogleMap from './components/GoogleMap'

export const metadata: Metadata = {
  title: 'Contact IFIA Bharat - Innovation Support and Guidance',
  description: 'Get in touch with IFIA Bharat for membership information, program participation, sponsorship opportunities, mentorship, and general queries. We\'re here to support your innovation journey.',
  keywords: 'IFIA Bharat, contact, innovation support, membership, sponsorship, mentorship',
}

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-6xl font-bold  mb-8 text-center">Contact Us</h1>
        <p className="text-lg text-gray-700 mb-12 text-center max-w-3xl mx-auto">
          We are here to support and guide you in your innovation journey. Whether you are an inventor,
          entrepreneur, academic, or corporate partner, we welcome your queries and are eager to assist.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <ContactForm />
          <div>
            <ContactDetails />
            <GoogleMap />
          </div>
        </div>
      </div>
    </main>
  )
}

