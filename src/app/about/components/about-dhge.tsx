import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function AboutDhge() {
  return (
    <section className="py-12 px-4 md:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-3xl font-bold text-center text-gray-800">About DHGE</CardTitle>
          </CardHeader>
          <CardContent className="text-lg text-gray-700 space-y-4">
            <p>
              Dr. Hiremath Global Enterprises Private Limited is a multifaceted organization advancing innovation in
              construction, technology, and services. It delivers high-performance construction chemicals, expert
              application, and maintenance, while providing bespoke event management and third-party marketing.
            </p>
            <p>
              In technology, the company specializes in AI development, ITSM consultancy, audits, and security
              solutions. There is no public record of direct investments in gene therapy or detailed Middle East
              healthcare expansion by Dr. Vishwannath Hiremath.
            </p>
            <p>
              Notably, Dr. Hiremath Global Enterprises now supports IFIA Bharat in India to help scale Indian
              inventions and innovations. The UAE continues to promote healthcare innovation with AI/ML.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
