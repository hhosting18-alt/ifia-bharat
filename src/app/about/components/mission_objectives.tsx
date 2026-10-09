"use client";

import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function Mission_Objectives() {
  return (
    <section className="py-20 px-4 bg-white">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={cardVariants}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-center mb-8"
      >
        <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
          Mission and Objectives
        </h2>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto"
      >
        <Card className="h-full hover:shadow-lg transition-shadow">
          <CardContent className="p-8 text-lg text-gray-700 leading-relaxed">
            <p>
              As a non-profit organization, IFIA aims to disseminate a culture
              of invention and innovation, support inventors, facilitate
              technology transfer, and foster cooperation with related
              organizations. IFIA collaborates with numerous international
              bodies to achieve these goals.
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </section>
  );
}
