"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function GlobalNetwork() {
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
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
          <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
            Global Network and Activities
          </h2>
          <br />
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Through its regional chapters, including IFIA Bharat, the
            organization actively implements targeted programs to address both
            local and global innovation needs.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Card 1: Regional Chapters */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={cardVariants}
            transition={{ duration: 0.5 }}
          >
            <Card className="h-full hover:shadow-lg transition-shadow bg-white">
              <CardHeader>
                <CardTitle className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                  Regional Chapters
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg font-semibold mb-4 text-gray-800">
                  IFIA Bharat and Beyond
                </p>
                <p className="text-muted-foreground">
                  Through its regional chapters, including IFIA Bharat, the
                  organization actively implements targeted programs to address
                  both local and global innovation needs.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Card 2: Strategic Partnerships */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={cardVariants}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="h-full hover:shadow-lg transition-shadow bg-white">
              <CardHeader>
                <CardTitle className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                  Strategic Partnerships
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg font-semibold mb-4 text-gray-800">
                  Collaboration with International Bodies
                </p>
                <p className="text-muted-foreground">
                  IFIA maintains strong strategic partnerships with leading
                  organizations, including:
                </p>
                <ul className="list-disc text-muted-foreground list-inside mt-2">
                  <li>WIPO (World Intellectual Property Organization)</li>
                  <li>
                    UNIDO (United Nations Industrial Development Organization)
                  </li>
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Card 3: Key Events and Initiatives */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={cardVariants}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-8"
        >
          <Card className="h-full hover:shadow-lg transition-shadow bg-white">
            <CardHeader>
              <CardTitle className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                Key Events and Initiatives
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg font-semibold mb-4 text-gray-800">
                International Invention Shows
              </p>
              <p className="text-muted-foreground">
                Showcasing groundbreaking inventions from around the world.
              </p>
              <p className="text-lg font-semibold mb-4 mt-4 text-gray-800">
                Technology Transfer Conferences
              </p>
              <p className="text-muted-foreground">
                Facilitating the exchange of cutting-edge technologies across
                industries.
              </p>
              <p className="text-lg font-semibold mb-4 mt-4 text-gray-800">
                Innovation Exhibitions
              </p>
              <p className="text-muted-foreground">
                Promoting creativity and innovation on a global scale.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
