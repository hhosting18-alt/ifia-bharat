"use client";

import { motion } from "framer-motion";

export default function HistoryIFIA() {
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
            History of IFIA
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
            transition={{ duration: 0.5 }}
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
                <strong>
                  The International Federation of Inventors’ Associations (IFIA)
                </strong>{" "}
                was established during the first International Inventors
                Conference held on 11 July 1968 in London. This event marked the
                beginning of effective international cooperation between
                national inventors&apos; associations. Representatives from
                seven countries Denmark, Finland, West Germany, Great Britain,
                Norway, Sweden, and Switzerland came together to form this
                federation.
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
                Mr. Harald, Director of the Swedish Inventions Office, along
                with Mr. Leif Nordstrand, played pivotal roles in laying the
                groundwork for this international body. The initial statutes
                were drafted on 27 June 1968, circulated among members, and
                subsequently approved during the General Assembly meeting.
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
                Mr. W.A. Richardson, chairman of the British Institute of
                Patentees and Inventors, was elected as the first President of
                IFIA. The vice presidents included Dr. F. Burmester (West
                Germany), S. Green (Great Britain), F. Pfaffli (Switzerland),
                and H. Romanus (Sweden).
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
                The IFIA Secretariat was opened at 207 Abbey House, 2-8 Victoria
                Street, Westminster, London, with Mr. A. L. T. Cotterell as its
                Secretary.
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
                To commemorate the inauguration, the council of the Institute of
                Patentees and Inventors hosted a dinner at the Hotel Café Royal
                in London. The first IFIA bulletin was published in September
                1968, outlining the federation&apos;s objectives.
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
                In 1984, IFIA, in collaboration with the World Intellectual
                Property Organization (WIPO), organized its first international
                symposium on inventors&apos; issues at WIPO headquarters in
                Geneva.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
