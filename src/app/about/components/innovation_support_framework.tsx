"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function InnovationSupportFramework() {
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const listItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="container mx-auto">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={cardVariants}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-4">
            {/* <Target className="w-10 h-10" /> */}
            <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              Innovation Support Framework
            </h2>
          </div>
        </motion.div>

        {/* Content Section */}
        <section className="mb-16">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={cardVariants}
            transition={{ duration: 0.5 }}
            className="bg-white p-8 rounded-lg shadow-lg"
          >
            <p className="mb-6 text-lg text-gray-700">
              IFIA Bharat is dedicated to supporting India&apos;s inventors and
              innovations through multiple initiatives
            </p>
            <motion.ul
              className="space-y-4"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={listItemVariants}
              transition={{ staggerChildren: 0.2 }}
            >
              {[
                "International collaboration opportunities",
                "Technical and commercial validation",
                "Professional recognition through the INV Title program",
                "Global exhibition and networking platforms",
                "Knowledge sharing and best practices exchange",
                "IFIA's global network includes partnerships with organizations like USAID, which provides financial assistance to innovators. Additionally, IFIA supports green innovations in collaboration with WIPO and organizes over 60 events and innovation festivals worldwide.",
              ].map((service, index) => (
                <motion.li
                  key={index}
                  variants={listItemVariants}
                  className="flex items-start"
                >
                  <ArrowRight className="text-blue-600 mr-3 mt-1 flex-shrink-0" />
                  <span className="text-gray-800">{service}</span>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </section>
      </div>
    </section>
  );
}
