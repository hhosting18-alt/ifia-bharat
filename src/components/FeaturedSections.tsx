import Button from './Button'

const featuredPrograms = [
  { title: 'National Innovation Challenges', description: 'Participate in nationwide innovation contests' },
  { title: 'Startup Mentorship', description: 'Get guidance from industry experts' },
]

const successStories = [
  { name: 'John Doe', project: 'EcoTech Solutions', description: 'Revolutionizing waste management' },
  { name: 'Jane Smith', project: 'HealthAI', description: 'AI-powered healthcare diagnostics' },
]

const upcomingEvents = [
  { title: 'Innovation Summit 2023', date: 'October 15-17, 2023' },
  { title: 'Startup Pitch Day', date: 'November 5, 2023' },
]

export default function FeaturedSections() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h2 className="text-3xl font-bold mb-6">Featured Programs</h2>
            <ul className="space-y-4">
              {featuredPrograms.map((program, index) => (
                <li key={index} className="bg-white p-4 rounded-lg shadow">
                  <h3 className="text-xl font-semibold mb-2">{program.title}</h3>
                  <p className="text-gray-600 mb-4">{program.description}</p>
                  <Button href="/programs" variant="small">Learn More</Button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-6">Success Stories</h2>
            <ul className="space-y-4">
              {successStories.map((story, index) => (
                <li key={index} className="bg-white p-4 rounded-lg shadow">
                  <h3 className="text-xl font-semibold mb-2">{story.name}</h3>
                  <h4 className="text-lg font-medium text-blue-600 mb-2">{story.project}</h4>
                  <p className="text-gray-600">{story.description}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-6">Upcoming Events</h2>
            <ul className="space-y-4">
              {upcomingEvents.map((event, index) => (
                <li key={index} className="bg-white p-4 rounded-lg shadow">
                  <h3 className="text-xl font-semibold mb-2">{event.title}</h3>
                  <p className="text-gray-600 mb-4">{event.date}</p>
                  <Button href="/events" variant="small">Register</Button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

