"use client";

import { motion } from "framer-motion";

export default function HistoryINV() {
  return (
    <section className="py-20 px-4 bg-muted/50">
      <div className="container mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
            History of INV Title
          </h2>
        </motion.div>
        <div className="relative">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 2.0 }}
            className="border-l-4 border-blue-600 absolute h-full left-1/2 transform -translate-x-1/2"
          ></motion.div>
          <div className="space-y-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.5 }}
              className="relative bg-white p-8 rounded-lg shadow-lg w-full sm:w-3/4 md:w-1/2 mx-auto"
            >
              <p className="text-gray-700">
                The INV title initiative was launched by IFIA to
                institutionalize the recognition of inventors.
              </p>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.5 }}
              className="relative bg-white p-8 rounded-lg shadow-lg w-full sm:w-3/4 md:w-1/2 mx-auto"
            >
              <p className="text-gray-700 mt-4">
                The first INV title was awarded to a Nobel Prize winner in 1977.
              </p>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.5 }}
              className="relative bg-white p-8 rounded-lg shadow-lg w-full sm:w-3/4 md:w-1/2 mx-auto"
            >
              <p className="text-gray-700 mt-4">
                A significant milestone was achieved on September 11, 2017,
                during IFIA&apos;s executive meeting in Visakhapatnam, India,
                which officially approved the project.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
