"use client";

import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { useEffect, useState } from "react";

export default function DirectorMessage() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        when: "beforeChildren",
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  };

  if (!isMounted) {
    return null;
  }

  return (
    <section className="py-20">
      <div className="container px-4 mx-auto" suppressHydrationWarning>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
            <CardContent className="p-6 md:p-10">
              <motion.div variants={itemVariants}>
                <Quote className="w-12 h-12 text-blue-600 mb-6 animate-pulse" />
              </motion.div>
              <motion.h2
                variants={itemVariants}
                className="text-3xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600"
              >
                Message from the National Director
              </motion.h2>
              <div className="prose prose-lg">
                <motion.div
                  variants={itemVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <p className="mb-4">
                    Dear Innovators, Entrepreneurs, and Partners,
                  </p>
                  <p className="mb-4">
                    As the National Director of IFIA Bharat, it fills me with
                    immense pride to reflect on our remarkable journey. From our
                    inception, we have been steadfast in our mission to
                    cultivate a thriving ecosystem of innovation and
                    entrepreneurship in India. Over the years, we have witnessed
                    the transformative power of innovation, not only in
                    fostering economic growth but also in addressing some of the
                    most pressing social challenges of our time.
                  </p>
                  <p className="mb-4">
                    Our achievements stand as a testament to the collective
                    efforts of our members and partners. With over 10,000
                    inventions supported and 1,000+ startups incubated, IFIA
                    Bharat has played a pivotal role in positioning India as a
                    burgeoning hub of innovation. The impact of our work is
                    evident in the new jobs created, the cutting-edge
                    technologies developed, and the significant contributions to
                    the global intellectual property landscape.
                  </p>
                  <p className="mb-4">
                    However, this is just the beginning. As we look towards the
                    future, our vision is clear: to establish India as a global
                    leader in innovation and entrepreneurship. The next decade
                    is pivotal. We aim to support 50,000 inventors, create
                    25,000 jobs, and facilitate the development of 1,000 new
                    products and technologies by 2034. These ambitious goals
                    reflect our commitment to not only fostering innovation but
                    ensuring it translates into tangible benefits for our
                    society and economy.
                  </p>
                  <p className="mb-4">
                    Innovation is not just an enabler of economic progress; it
                    is a catalyst for social change. By empowering individuals
                    with the tools, resources, and networks they need, we can
                    drive inclusive growth and improve the quality of life for
                    millions. This is a mission that requires collective effort,
                    and I wholeheartedly invite all stakeholders—innovators,
                    investors, academia, and industry leaders—to join us in this
                    journey.
                  </p>
                  <p className="mb-4">
                    Together, we can unlock the full potential of Indian
                    ingenuity, making a lasting impact on our nation and the
                    world. Let us continue to innovate, collaborate, and create
                    a future where India leads the world in innovation and
                    entrepreneurship.
                  </p>
                  <p>Warm regards,</p>
                </motion.div>
              </div>
              <motion.div variants={itemVariants} className="mt-6">
                <p className="font-semibold">Anand Kannan</p>
                <p className="text-muted-foreground">
                  National Director, IFIA Bharat
                </p>
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
