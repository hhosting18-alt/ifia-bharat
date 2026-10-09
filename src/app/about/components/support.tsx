"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChevronRight, Globe, Gift } from 'lucide-react'

const supportData = [
  { title: "USAID Partnership", description: "Financial assistance to innovators through partnership with USAID." },
  { title: "Green Innovations", description: "Collaboration with WIPO to support green innovations." },
  { title: "Global Events", description: "Organization of over 60 events and innovation festivals worldwide." }
]

const membershipTypes = [
  "Fellows", "Full Members", "Corresponding Members", "Collaborating Members", "Chapter Members"
]

const benefits = [
  "Increased visibility",
  "International interaction",
  "Special offers for international invention exhibitions",
  "Connections with key players in business, academia, and institutions",
  "Access to innovation processes",
  "Involvement in policymaking and advocacy",
  "Training workshops on intellectual property",
  "Platforms for commercializing inventions"
]

export default function IFIASupportAndMembership() {
  return (
    <div className="bg-white min-h-screen p-8">
      {/* Removed h1 title as per update 1 */}
      <div className="max-w-4xl mx-auto space-y-16">
        <SupportSection />
        <MembershipSection />
        <BenefitsSection />
      </div>
    </div>
  )
}

function SupportSection() {
  return (
    <section>
      <motion.h2 
        className="text-3xl font-semibold text-blue-600 mb-6"
        whileHover={{ scale: 1.05, color: "#2563EB" }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        Support for Innovation
      </motion.h2>
      <div className="grid gap-6">
        {supportData.map((item, index) => (
          <motion.div key={index} whileHover={{ scale: 1.02, boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)" }} transition={{ type: "spring", stiffness: 300 }}>
            <Card>
              <CardHeader>
                <CardTitle className="text-blue-600">{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p>{item.description}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

function MembershipSection() {
  return (
    <section>
      <motion.h2 
        className="text-3xl font-semibold text-blue-600 mb-6"
        whileHover={{ scale: 1.05, color: "#2563EB" }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        Membership
      </motion.h2>
      <motion.div whileHover={{ scale: 1.02, boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)" }} transition={{ type: "spring", stiffness: 300 }}>
        <Card>
          <CardHeader>
            <CardTitle className="text-blue-600 flex items-center">
              <Globe className="mr-2" />
              Regional Offices and Membership
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-4">IFIA has established 10 regional offices across Latin America, Central Asia, and other regions to enhance its global outreach. These offices promote innovation, support inventors, and encourage collaboration.</p>
            <h3 className="text-lg font-semibold mb-2">Membership Types:</h3>
            <ul className="list-disc pl-5">
              {membershipTypes.map((type, index) => (
                <motion.li 
                  key={index}
                  className="mb-1"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {type}
                </motion.li>
              ))}
            </ul>
            <p className="mt-4">IFIA represents over 200 institutions globally. Local Chapters within member institutions serve as grassroots platforms, fostering a culture of innovation and supporting the federation&apos;s mission.</p>
          </CardContent>
        </Card>
      </motion.div>
    </section>
  )
}

function BenefitsSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section>
      <motion.h2 
        className="text-3xl font-semibold text-blue-600 mb-6"
        whileHover={{ scale: 1.05, color: "#2563EB" }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        Membership Benefits
      </motion.h2>
      <motion.div whileHover={{ scale: 1.02, boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)" }} transition={{ type: "spring", stiffness: 300 }}>
        <Card>
          <CardHeader>
            <CardTitle className="text-blue-600 flex items-center">
              <Gift className="mr-2" />
              Membership Benefits
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {benefits.map((benefit, index) => (
                <motion.li 
                  key={index}
                  className="flex items-center"
                  onHoverStart={() => setHoveredIndex(index)}
                  onHoverEnd={() => setHoveredIndex(null)}
                >
                  <ChevronRight 
                    className={`mr-2 transition-colors duration-200 ${
                      hoveredIndex === index ? 'text-blue-600' : 'text-gray-400'
                    }`}
                  />
                  <span>{benefit}</span>
                </motion.li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </motion.div>
    </section>
  )
}

