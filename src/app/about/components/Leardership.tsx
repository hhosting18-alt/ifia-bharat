"use client";

import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import Image from "next/image";

const leaders = [
  
  {
    name: "Anand Kannan",
    role: "National Director",
    bio: `National Director, driving strategic initiatives and operations, ensuring organizational growth and 
impactful leadership at a national level.`,
    image: "/images/anand2.jpg",
  },
  {
    name: "Sagar Moudgal",
    role: "President, Academia & Industries Connect",
    bio: `Bridges academia and industry, building partnerships that connect institutions, researchers and 
students with industry to drive innovation and real-world impact.`,
    image: "/images/president-academia.jpeg",
  },
  {
    name: "Dr.Marcelo Vivacqua",
    role: "Principal Mentor",
    bio: ` Veterinary doctor, biotech innovator, TOP100 inventor, ABIPIR founder, and creator of 
IFIA-ABIPIR Global Startup Connections Program.`,
    image: "/images/Dr.Marcelo.jpeg",
  },
  
  // {
  //   name: "Dr. Vishwannath Hiremath ",
  //   role: "Board Director",
  //   bio: `Oral and maxillofacial surgeon, 27+ years dental excellence, Manipal University graduate, award-winning practitioner recognized as "Best Consultant Dentist in South India," and Chairman of Dr. Hiremath Hospitals with expertise in facial jaw surgery.`,
  //   image: "/images/Vishwa-ifia.jpg",
  // },
  {
    name: "Dr. KARTHIK RAMESH",
    role: "Board Director",
    bio: `Healthcare technology leader, AI/ML pioneer, Sentinel AI ML Labs founder, 100+ awards recipient, and digital transformation expert with 25+ years of global CXO experience across financial services and healthcare platforms.`,
    image: "/images/karthik-ramesh.jpeg",
  },
//   {
//     name: "Dr.INV.Vishal Rao",
//     role: "Board Member",
//     bio: `Oncologist, inventor of Aum Voice Prosthesis, globally recognized innovator with 18+ patents 
// and leadership in healthcare advisory boards.`,
//     image: "/images/VISHAL.jpg",
//   },
//   {
//     name: "Dr. Jitendra Kumar",
//     role: "Board Member",
//     bio: `Expert in Life Sciences incubation, mentoring biotech startups, advancing commercialization, 
// funding, innovation, and translational research ecosystems.`,
//     image: "/images/JITENDRA.jpeg",
//   },
  {
    name: "Dr. Sapna Poti",
    role: "Board Member",
    bio: `Strategic alliances leader, fostering innovation, industry-academia partnerships, research 
collaborations, skill development, and advancing India's startup ecosystem.` ,
    image: "/images/Sapna-Poti.png",
  },
  {
    name: "Dr.INV.Shivakiran Makam",
    role: "Board Member",
    bio: `Visionary driving affordable healthcare, rural startups, innovation, sustainable technologies, and 
mentoring in incubator ecosystems and product development.`,
    image: "/images/SHIV KIRAN.jpeg",
  },
  {
    name: "Dr.Satish M Bhavankar",
    role: "Board Member",
    bio: ` Visionary leader empowering startups to scale nationally and globally, driving innovation, 
strategic growth, and entrepreneurial success.`,
    image: "/images/DR.SATISH.JPG",
  },
  {
    name: "Sanjay Koppikar",
    role: "Advisory board",
    bio: `Bangalore serial entrepreneur, IIMB alum, EvoluteIQ/Quadwave co-founder, author, TEDx speaker, launching “Million Mutinies” for social impact.`,
    image: "/images/sanjay.png",
  },
  {
    name: "Dr. Uma Nambiar",
    role: "Advisory board",
    bio: `Neurosurgeon, healthcare CEO, digital health advocate, international consultant across Indian-African-Sri Lankan systems, and mentor to healthcare industry leaders with 40+ years of medical excellence.`,
    image: "/images/uma-ifia.png",
  },
  {
    name: "Mr.Ganesh Hegde",
    role: "IFIA Advisory Board",
    bio:` Project management expert, specializing in implementing and managing impactful initiatives to 
    ensure operational efficiency and organizational success.` , 
    image: "/images/GANESH HEGDE.jpeg",
  },
  {
    name: "Dr.Chef Avin Thaliath",
    role: "IFIA Advisory Board",                                            
    bio: ` Accomplished culinary expert and educator with extensive experience in hospitality management,
 specializing in oenology, tourism, and strategic industry leadership.`,
    image: "/images/Dr. Chef Avin Thaliath.jpeg",
  },
//   {
//     name: "Dr.Prasun Mishra",
//     role: "IFIA Advisory Board",
//     bio: `Life sciences leader advancing biotech innovation, entrepreneurship, drug development, and 
// precision medicine with impactful investments and strategic leadership.  
// `,
//     image: "/images/Dr. Prasun Mishra.jpeg",
//   },
//   {
//     name: "Mr.Soumanil Mukherji",
//     role: "IFIA Advisory Board",
//     bio: ` Experienced in project management, business operations, and strategic planning, delivering 
// high-impact projects with leadership and operational efficiency.  `,
//     image: "/images/Mr.Soumanil Mukherji.jpeg",
//   },
  {
    name: "Dr.Sharathchandra R G",
    role: "IFIA Advisory Board",
    bio: ` Researcher in fungal endophytes, desiccation tolerance, and proteomics, leading funded 
projects and presenting globally in plant biotechnology.   `,
    image: "/images/SHARAT CHANDRA.JPG",
  },
  {
    name: "Mr.Vishwas Rao",
    role: "IFIA Advisory Board",
    bio: `Finance and Operations expert with 20+ years' experience in cost management, process 
optimization, and stakeholder collaboration for sustainable growth.   
`,
    image: "/images/VISHWAS.jpeg",
  },
  {
    name: "Mr.Akarshak Bose",
    role: "IFIA Projects Director-North & East India",
    bio: `Leads project implementation across North and East India, ensuring operational excellence, 
regional impact, and high-quality outcomes.   
`,
    image: "/images/akarshak2.jpg",
  },
  {
    name: "Jake Mendelssohn",
    role: "IFIA Children & Youth Innovation Wing",
    bio: `With an engineering degree, MBA, and 36 years supporting K-12 innovation, he designs products, 
teaches, and fosters creativity globally.`,
    image: "/images/jake.png",
  },
  
  {
    name: "Juli Shively ",
    role: "IFIA Children & Youth Innovation wing ",
    bio: `COO at Innovation World™, co-founder of GIFT, supporting global student innovation with 30+ 
    years of operations expertise. `,
    image: "/images/juli.png",
  },
  {
    name: "K.SENTHILKUMAR",
    role: "IFIA Advisory Board",
    bio: "Distinguished member of the IFIA Advisory Board.",
    image: "/images/k-senthilkumar.png",
  },
  {
    name: "Mr.Onkar Gauridhar",
    role: "IFIA Bharat Maharashtra Head",
    bio: "Leads IFIA Bharat's work in Maharashtra.",
    image: "/images/onkar-gauridhar.jpg",
  },
];

export default function Leadership() {
  return (
    <section className="py-20 bg-muted/50">
      <div className="container px-4 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-6xl font-bold mb-4">Leadership Team</h2>
          <p className="text-muted-foreground max-w-4xl mx-auto">
            Meet the visionaries leading IFIA Bharat towards a future of
            innovation.
          </p>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {leaders.map((leader, index) => (
            <motion.div
              key={leader.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="overflow-hidden hover:shadow-lg hover:shadow-blue-500 transition-shadow h-full flex flex-col">
                <CardContent className="p-0 flex flex-col h-full">
                  <div className="relative h-64">
                    <Image
                      src={leader.image || "/placeholder.svg"}
                      alt={leader.name}
                      fill
                      className="object-contain grayscale"
                    />
                  </div>
                  <div className="p-6 flex-grow flex flex-col">
                    <h3 className="text-xl font-semibold mb-1">
                      {leader.name}
                    </h3>
                    <p className="text-blue-600 mb-4">{leader.role}</p>
                    <p className="text-muted-foreground text-sm">
                      {leader.bio}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


