"use client";

import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Globe, Users } from "lucide-react";

export default function RegionalOfficesMemberships() {
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className="py-20 px-4 bg-white">
      <div className="container mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={cardVariants}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
            Regional Offices and Membership
          </h2>
        </motion.div>
        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={cardVariants}
            transition={{ duration: 0.5 }}
          >
            <Card className="h-full hover:shadow-lg transition-shadow">
              <CardContent className="p-8 text-lg text-gray-700 leading-relaxed">
                <div className="flex items-center gap-4 mb-4">
                  <Globe className="w-8 h-8 text-blue-600" />
                  <h3 className="text-2xl font-bold">Regional Offices</h3>
                </div>
                <p>
                  To enhance its global outreach, IFIA has established 10
                  regional offices across Latin America, Central Asia, and other
                  regions. These offices promote innovation, support inventors,
                  and encourage collaboration.
                </p>
              </CardContent>
            </Card>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={cardVariants}
            transition={{ duration: 0.5 }}
          >
            <Card className="h-full hover:shadow-lg transition-shadow">
              <CardContent className="p-8 text-lg text-gray-700 leading-relaxed">
                <div className="flex items-center gap-4 mb-4">
                  <Users className="w-8 h-8 text-purple-600" />
                  <h3 className="text-2xl font-bold">Membership</h3>
                </div>
                <p>
                  IFIA&apos;s membership structure includes Fellows, Full
                  Members, Corresponding Members, Collaborating Members, and
                  Chapter Members, representing over 200 institutions globally.
                  Local Chapters within member institutions serve as grassroots
                  platforms, fostering a culture of innovation and supporting
                  the federation&apos;s mission.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={cardVariants}
          transition={{ duration: 0.5 }}
          className="mt-12"
        >
          <div className="bg-muted rounded-md p-8 shadow-lg">
            <div className="flex items-center gap-4 mb-4">
              <Users className="w-8 h-8 text-purple-600" />
              <h3 className="text-2xl font-bold">Membership Benefits</h3>
            </div>
            <p className="text-lg text-gray-700 leading-relaxed">
              IFIA members benefit from increased visibility, international
              interaction, special offers for participation in international
              invention exhibitions, and opportunities to connect with key
              players in business, academia, and institutions. Members also gain
              access to innovation processes, policymaking, advocacy, training
              workshops on intellectual property, and platforms for
              commercializing inventions.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
