'use client'

import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { HistoryIcon } from 'lucide-react'

const milestones = [
  {
    year: 1968,
    title: 'IFIA Establishment',
    description: 'IFIA was established with a mission to unite inventors globally.'
  },
  {
    year: 2010,
    title: 'IFIA Bharat Launch',
    description: 'Launch of the IFIA Bharat chapter, focusing on fostering innovation within India.'
  },
  {
    year: '2024-2034',
    title: 'Future Goals',
    description: 'Support 50,000 inventors, create 25,000 jobs, and develop 1,000 new products and technologies.'
  }
]

export default function History() {
  return (
    <section className="py-20 bg-muted/50">
      <div className="container px-4 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold mb-4">History & Achievements</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our journey of fostering innovation and supporting inventors across India.
          </p>
        </motion.div>
        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-px bg-border" />
          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className={`flex ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}
              >
                <Card className="w-full md:w-[calc(50%-2rem)] hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <HistoryIcon className="w-6 h-6 text-blue-600" />
                      <h3 className="text-xl font-bold">{milestone.year}</h3>
                    </div>
                    <h4 className="font-semibold mb-2">{milestone.title}</h4>
                    <p className="text-muted-foreground">{milestone.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

