'use client'

import React from "react";
import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
}

const About = () => {
  const context = `The "Inv" title is a distinguished recognition conferred by the International
Federation of Inventors' Associations (IFIA) to inventors who meet specific criteria. This title
acknowledges the contributions of inventors and innovators, placing them in a unique
category akin to the way academic and professional titles like "Dr" or "Eng" are used.`

  return (
    <section className="py-20 px-4 bg-muted/50">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={cardVariants}
        transition={{ duration: 0.5 }}
        className="py-20 px-4 bg-muted/50 flex justify-center items-center"
      >
        <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
          INV Title: Recognition for Inventors
        </h2>
      </motion.div>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={cardVariants}
          transition={{ duration: 0.5 }}
        >
          <Card className="h-full hover:shadow-lg transition-shadow">
            <CardContent className="p-8 text-lg text-gray-700 leading-relaxed">
              {context}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
