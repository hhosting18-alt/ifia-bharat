"use client";

import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function LeadershipHeritage() {
  return (
    <section className="py-20 px-4 bg-muted/50">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={cardVariants}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-center mb-8"
      >
        <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
          Global Leadership & Heritage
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
            <strong>
              The International Federation of Inventors&apos; Associations
              (IFIA)
            </strong>
            , founded in 1968 and headquartered in
            <span className="inline-flex items-center">
              Geneva, Switzerland{" "}
              <MapPin className="w-6 h-6 text-blue-600 ml-1" />
            </span>
            , is the world&apos;s leading organisation for invention and
            innovation. Under the leadership of President Mr. Ali Reza Rastegar,
            IFIA has expanded its reach to over 100 member countries, working in
            collaboration with the United Nations and the World Intellectual
            Property Organization <strong>(WIPO)</strong>.
          </CardContent>
        </Card>
      </motion.div>
    </section>
  );
}
