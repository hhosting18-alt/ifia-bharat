"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import {
  ArrowRight,
  File,
  Lightbulb,
  LucideDollarSign,
  Sprout,
  Target,
  Users,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8 } },
};

const slideUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.2 } },
};

const listItemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0 },
};

const metrics = [
  {
    title: "Patents Filed",
    value: 1000000,
    description: "globally under IFIA’s support",
    icon: File,
  },
  {
    title: "Startups Supported",
    value: 1000,
    description: "driving entrepreneurship and job creation",
    icon: Sprout,
  },
  {
    title: "Jobs Created",
    value: 100000,
    description: "through innovative ventures supported by IFIA",
    icon: Users,
  },
  {
    title: "Revenue Generated",
    value: 1000000000,
    description: "Innovators supported by IFIA have collectively generated",
    icon: LucideDollarSign,
    isCurrency: true,
  },
  {
    title: "Products & Technologies",
    value: 1000,
    description: "developed, reflecting our contribution to advancement.",
    icon: Lightbulb,
  },
  {
    title: "Funds Secured",
    value: 500000000,
    description: "for innovation support",
    icon: LucideDollarSign,
    isCurrency: true,
  },
];

const formatNumber = (num: number) => {
  if (num >= 1000000000) {
    return (num / 1000000000).toFixed(1) + "B";
  } else if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + "M";
  } else {
    return num.toLocaleString();
  }
};

export default function AboutIfiaBharath() {
  const [counts, setCounts] = useState(metrics.map(() => 0));

  useEffect(() => {
    const interval = setInterval(() => {
      setCounts((prevCounts) =>
        prevCounts.map((count, index) =>
          count < metrics[index].value
            ? count + Math.ceil(metrics[index].value / 100)
            : metrics[index].value
        )
      );
    }, 30);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      className="min-h-screen bg-white"
      initial="hidden"
      animate="visible"
      variants={fadeIn}
    >
      <div className="container mx-auto px-4 py-12">
        <motion.section
          className=" relative"
          variants={slideUp}
          viewport={{ once: true }}
        ></motion.section>
        <motion.h1
          variants={slideUp}
          className="text-4xl md:text-5xl font-bold mb-16 text-center"
        >
          About IFIA BHARAT
        </motion.h1>
        <div className="relative z-10">
          {/* <motion.p variants={slideUp} className="text-lg mb-8 leading-relaxed">
          Yenilik Foundation, a Section 8 nonprofit, is licensed to operate IFIA Bharat (International Federation of Inventors&apos; Associations - Bharat Chapter) in Bharat, enabling it to foster innovation and drive progress across industries. This association leverages IFIA&apos;s global network and Yenilik Foundation&apos;s local focus to empower Indian innovators, startups, and researcher by providing funding, mentorship, events, training, and international exposure. Together, IFIA Bharat supports the development of commercially viable solutions, facilitates technology transfer, and hosts initiatives like innovation challenges and workshops, creating a robust ecosystem that drives impactful indigenous innovation and positions Bharat as a global hub for entrepreneurship and invention.
          </motion.p> */}
        </div>
        <motion.section
          className="mb-16 relative"
          variants={slideUp}
          viewport={{ once: true }}
        >
          <div className="relative z-10">
            <motion.h2
              variants={slideUp}
              className="text-3xl font-semibold mb-6 text-black"
            >
              Driving Innovation in India
            </motion.h2>
            <motion.p
              variants={slideUp}
              className="text-lg mb-4 leading-relaxed"
            >
              Yenilik Foundation, a Section 8 nonprofit, is licensed to operate IFIA Bharat (International 
Federation of Inventors&apos; Associations - Bharat Chapter), enabling it to foster innovation and drive 
progress across industries. This collaboration leverages IFIA&apos;s global network and Yenilik 
Foundation&apos;s local expertise to empower Indian innovators, startups, and researchers by providing 
funding, mentorship, training, events, and international exposure. 
IFIA Bharat supports the development of commercially viable solutions, facilitates technology 
transfer, and organizes initiatives like innovation challenges and workshops. By building a robust 
ecosystem, Yenilik Foundation positions Bharat as a global hub for entrepreneurship and invention, 
driving impactful indigenous innovation and contributing to Bharat&apos;s leadership in the global 
innovation landscape.
            </motion.p>
          </div>
        </motion.section>

        <section className="mb-16">
          <h2 className="text-3xl font-semibold mb-6 text-black">
            Mission & Vision
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="hover:bg-blue-100 hover:border-blue-600  text-black transform hover:scale-105 transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex text-[#0056B3] items-center">
                  <Target className="mr-2 text-[#0056B3]" />
                  Mission
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-semibold mb-2 text-xl">
                  &quot;To foster a culture of innovation that empowers
                  individuals and organizations to create impactful
                  solutions.&quot;
                </p>
                <p>
                  IFIA Bharat is committed to nurturing an environment where
                  creativity and invention thrive, aiming to empower innovators
                  with the resources and support they need to address real-world
                  challenges.
                </p>
              </CardContent>
            </Card>
            <Card className="hover:bg-blue-100 hover:border-blue-600  text-black transform hover:scale-105 transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex text-[#0056B3] items-center">
                  <Lightbulb className="mr-2 text-[#0056B3]" />
                  Vision
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-semibold mb-2 text-xl">
                  &quot;To establish India as a global leader in innovation and
                  entrepreneurship.&quot;
                </p>
                <p>
                  We envision a future where India is at the forefront of global
                  innovation, contributing groundbreaking technologies and
                  business models that shape the world economy.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <motion.section
          className="mb-16"
          variants={staggerContainer}
          viewport={{ once: true }}
        >
          <motion.h2
            variants={slideUp}
            className="text-3xl font-semibold mb-6 text-black"
          >
            Impact Metrics Globally
          </motion.h2>
          <div className="grid grid-cols-1 w-3/4 sm:w-full mx-auto  sm:grid-cols-2 md:grid-cols-3  gap-6">
            {metrics.map((metric, index) => (
              <motion.div key={index} variants={slideUp}>
                <Card className="bg-white transform hover:scale-105 transition-all duration-300 hover:border-blue-400 hover:shadow-[0_0_30px_rgba(147,197,253,0.8)] rounded-lg">
                  <CardContent className="pt-6">
                    <div className="flex justify-center mb-4">
                      <metric.icon className="w-12 h-12 text-[#0056B3]" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2 text-center text-black">
                      {metric.isCurrency
                        ? `$${formatNumber(counts[index])}`
                        : formatNumber(counts[index])}
                      +
                    </h3>
                    <p className="text-sm font-medium mb-1 text-center">
                      {metric.title}
                    </p>
                    <p className="text-xs text-muted-foreground text-center">
                      {metric.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          className="mb-16"
          variants={slideUp}
          viewport={{ once: true }}
        >
          <motion.h2
            variants={slideUp}
            className="text-3xl font-semibold mb-6 text-black"
          >
            Catalyzing India&apos;s Innovation Revolution
          </motion.h2>
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <p className="mb-4 text-lg leading-relaxed">
              IFIA Bharat bridges brilliant minds with global opportunities,
              fostering a structured ecosystem for inventors across the nation.
              Through a network of innovation hubs, partnerships with
              educational institutions, and international connections, we
              support grassroots innovators, researchers, and entrepreneurs in
              transforming ideas into impactful realities.
            </p>
          </div>
        </motion.section>

        <section className="mb-16">
          <h2 className="text-3xl font-semibold mb-6 text-black">Our Role</h2>
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <p className="mb-6 text-lg">
              IFIA Bharat&apos;s key initiatives include:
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
                "Innovation Support Services: Patent facilitation, intellectual property guidance, technical validation, and commercialization support.",
                "Global Opportunities: Access to IFIA's global network for collaboration and exposure.",
                "Mentorship: Guidance from industry experts and successful inventors.",
                "Events and Workshops: Platforms to showcase and scale innovations.",
              ].map((service, index) => (
                <motion.li
                  key={index}
                  variants={listItemVariants}
                  className="flex items-start"
                >
                  <ArrowRight className="text-[#0056B3] mr-2 mt-1 flex-shrink-0" />
                  <span>{service}</span>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-semibold mb-6 text-black">
            Our Partners
          </h2>
          <div className="flex items-center justify-center gap-12 mb-6">
          <Link href="https://fox59.com/business/press-releases/ein-presswire/637324172/ifia-bharat-partners-with-the-office-of-the-principal-scientific-adviser-psa-to-the-government-of-india/" target="_blank">
            <Image
              src="/images/principal-office.png"
              height={500}
              width={500}
              alt="Principal Scientific Adviser Office"
            />
          </Link>

          <Link href="https://healthcarecontinuum.org/" target="_blank">
            <Image
              src="/images/partner-2.jpeg"
              height={300}
              width={300}
              alt="Healthcare Continuum"
            />
          </Link>

            {/* Namma Mysore Foundation */}
            <Link href="https://nammamysorefoundation.org/" target="_blank">
              <Image
                src="/images/namma-mysore-logo.jpg"   // add this file in public/images
                height={300}
                width={300}
                alt="Namma Mysore Foundation"
              />
            </Link>
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-semibold mb-6 text-black">
            Institutional Network Development
          </h2>
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <p className="mb-6 text-lg">
              We have established strategic partnerships through Memorandums of
              Understanding (MOUs) with prestigious institutions across India to
              create vibrant innovation sub-chapters:
            </p>
            <div className="flex flex-wrap gap-3 mb-6">
              {[
                "AIC SKU, Ananthapur",
                "Tumkur University",
                "Amity University, Bangalore",
                "Amity University, Gwalior",
                "SRM University, Chennai-Ramapuram Campus",
              ].map((institution, index) => (
                <div
                  key={index}
                  className="bg-blue-200 border-[1px] border-blue-400 text-black hover:bg-blue-300 p-3 rounded-lg transition-colors duration-300"
                >
                  {institution}
                </div>
              ))}
            </div>
            <p className="text-lg">
              These sub-chapters serve as regional innovation hubs, providing
              localized support and resources to inventors in their respective
              regions.
            </p>
          </div>
        </section>
      </div>
    </motion.div>
  );
}
