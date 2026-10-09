'use client'

import { motion } from 'framer-motion'
import { ArrowRight, CheckIcon } from 'lucide-react'

const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
}

const listItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 }
}

export default function Body() {
    return (
        <section className="py-20 px-4 bg-white">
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
                    <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                        Significance and Process
                    </h2>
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
                            The INV title is awarded through a rigorous evaluation process overseen by the Chartered Innovators Council. This prestigious designation serves multiple purposes:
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
                                "Establishes a standardized system for recognizing genuine inventors and innovators",
                                "Provides professional credibility to accomplished inventors",
                                "Creates a distinguished community of recognized innovators",
                                "Facilitates networking and collaboration among verified inventors",
                            ].map((purpose, index) => (
                                <motion.li
                                    key={index}
                                    variants={listItemVariants}
                                    className="flex items-start"
                                >
                                    <ArrowRight className="text-blue-600 mr-3 mt-1 flex-shrink-0" />
                                    <span className="text-gray-800">{purpose}</span>
                                </motion.li>
                            ))}
                        </motion.ul>
                    </motion.div>
                </section>

                {/* Criteria for Eligibility */}
                <section className="mb-16">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={cardVariants}
                        transition={{ duration: 0.5 }}
                        className="bg-white p-8 rounded-lg shadow-lg"
                    >
                        <h3 className="text-2xl font-bold mb-4 text-gray-800">Criteria for Eligibility</h3>
                        <p className="mb-6 text-lg text-gray-700">
                            Applicants must meet one of the following criteria to be eligible for the INV title:
                        </p>
                        <motion.ol
                            className="list-decimal list-inside space-y-4"
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={listItemVariants}
                            transition={{ staggerChildren: 0.2 }}
                        >
                            {[
                                "Holding a national or international patent for the current year.",
                                "Winning a national or international invention award under IFIA's patronage.",
                                "Having a recommendation letter from an IFIA member office or a national government invention and innovation agency.",
                            ].map((criteria, index) => (
                                <motion.li
                                    key={index}
                                    variants={listItemVariants}
                                    className="text-gray-800"
                                >
                                    {criteria}
                                </motion.li>
                            ))}
                        </motion.ol>
                    </motion.div>
                </section>

                {/* Benefits of INV Membership */}
                <section className="mb-16">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={cardVariants}
                        transition={{ duration: 0.5 }}
                        className="bg-white p-8 rounded-lg shadow-lg"
                    >
                        <h3 className="text-2xl font-bold mb-4 text-gray-800">Benefits of INV Membership</h3>
                        <motion.ul
                            className="space-y-4"
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={listItemVariants}
                            transition={{ staggerChildren: 0.2 }}
                        >
                            {[
                                "Legal recognition of the title.",
                                "Free registration and booth space at international invention exhibitions under IFIA's patronage.",
                                "Monthly newsletters with updates on innovation, events, and funding opportunities.",
                                "Free registration on the AsiaIP exchange online invention marketplace.",
                                "Networking opportunities with other INV title members.",
                            ].map((benefit, index) => (
                                <motion.li
                                    key={index}
                                    variants={listItemVariants}
                                    className="flex items-start"
                                >
                                    <CheckIcon className="text-green-500 mr-3 mt-1 flex-shrink-0" />
                                    <span className="text-gray-800">{benefit}</span>
                                </motion.li>
                            ))}
                        </motion.ul>
                    </motion.div>
                </section>

                {/* Application Process */}
                <section className="mb-16">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={cardVariants}
        transition={{ duration: 0.5 }}
        className="bg-white p-8 rounded-lg shadow-lg"
      >
        <h3 className="text-2xl font-bold mb-4 text-gray-800">Application Process</h3>
        <motion.ol
          className="list-decimal list-inside space-y-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={listItemVariants}
          transition={{ staggerChildren: 0.2 }}
        >
          {[
            "Fill out the INV membership request form.",
            "Submit the form along with a copy of the relevant patent or official translation.",
            "Applications are to be sent to IFIA BHARAT.",
            "Upon approval, the prescribed fee must be paid for the INV membership.",
          ].map((step, index) => (
            <motion.li
              key={index}
              variants={listItemVariants}
              className="text-gray-800"
            >
              {step}
            </motion.li>
          ))}
        </motion.ol>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6"
        >
          <p className="font-semibold text-gray-800">Note:</p>
          <p className="text-gray-700 mt-2">
            Please note that the process and conditions may change from time to time. IFIA Bharat only processes the application, while the final decision rests with the IFIA Global Executive Council.
          </p>
        </motion.div>
      </motion.div>
    </section>


                {/* Terms and Conditions */}
                <section className="mb-16">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={cardVariants}
                        transition={{ duration: 0.5 }}
                        className="bg-white p-8 rounded-lg shadow-lg"
                    >
                        <h3 className="text-2xl font-bold mb-4 text-gray-800">Terms and Conditions</h3>
                        <motion.ul
                            className="space-y-4"
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={listItemVariants}
                            transition={{ staggerChildren: 0.2 }}
                        >
                            {[
                                "INV title holders are not part of IFIA's legal structure.",
                                "Services and support are provided through IFIA’s official members and offices.",
                                "Misuse of the title or providing false documents may lead to legal prosecution.",
                                "INV certificates are issued electronically, and renewal is required annually.",
                            ].map((term, index) => (
                                <motion.li
                                    key={index}
                                    variants={listItemVariants}
                                    className="flex items-start"
                                >
                                    <CheckIcon className="text-green-500 mr-3 mt-1 flex-shrink-0" />
                                    <span className="text-gray-800">{term}</span>
                                </motion.li>
                            ))}
                        </motion.ul>
                    </motion.div>
                </section>
            </div>
        </section>
    )
}
