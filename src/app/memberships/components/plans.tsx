"use client";

import { CheckIcon } from 'lucide-react';
import React from "react";
import { CardContainer, CardBody, CardItem } from "@/components/ui/3d-cards";
import { Button } from "@/components/ui/button";

const Plans = () => {
  const overview = "Becoming a member of IFIA Bharat connects you to a vibrant network of innovators, entrepreneurs, and thought leaders. Our membership offers access to invaluable resources, mentorship, and opportunities to contribute to India's innovation ecosystem.";

  const additionalBenefits = [
    "Global Exposure: Feature in IFIA's international publications and events.",
    "Certifications and Recognition: Access to IFIA Innovation Standard certifications, and eligibility for prestigious awards.",
    "Visa Programs: Eligibility for the Einstein Visa (USA) and OASIS Program (South Korea)",
  ];

  const tiers = [

    {
      name: "Launchpad Membership",
      description: "For startups, individual inventors, innovators, academicians, aspiring entrepreneurs, and researchers.",
      price: "₹5,000",
      features: [
        "Startup incubation and funding access",
        "Personalized mentorship and technical support",
        "Exposure to global innovation networks and markets",
      ],
      link: "https://bit.ly/IFIALP",
    },
    {
      name: "Professional Membership",
      description: "For incubators, accelerators, universities, and colleges.",
      price: "₹30,000",
      features: [
        "Collaboration on research and development projects",
        "Access to international patent databases and standards",
        "Opportunities to showcase innovations at global events",
      ],
      link: "https://bit.ly/IFIASUBCHAPTER",
    },
  ];

  return (
    <section className="">

      <div className="flex flex-col items-center justify-center gap-8 -mt-80 px-4 md:px-0">
        <div className="text-center max-w-3xl mb-8">
          <h2 className="text-6xl font-bold mb-4  dark:text-white">Membership Plans</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300">{overview}</p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-8">
          {tiers.map((tier, index) => (
            <CardContainer key={index} className="inter-var">
              <CardBody className="bg-gray-50 relative group/card dark:hover:shadow-2xl dark:hover:shadow-neutral-500/[0.1] dark:bg-black dark:border-white/[0.2] border-black/[0.1] w-full md:!w-[350px] h-auto rounded-xl p-6 border">
                <CardItem
                  translateZ="50"
                  className="text-xl font-bold text-neutral-600 dark:text-white"
                >
                  {tier.name}
                  <p className="text-sm font-normal text-neutral-500 dark:text-neutral-400 mt-2">
                    {tier.description}
                  </p>
                  <h2 className="text-5xl mt-4">{tier.price}</h2>
                  <p className="text-sm font-normal text-neutral-500 dark:text-neutral-400 mt-1">
                    Annual Membership fee
                  </p>
                </CardItem>
                <CardItem
                  translateZ="60"
                  className="text-neutral-500 text-sm max-w-sm mt-4 dark:text-neutral-300"
                >
                  <ul className="flex flex-col gap-2">
                    {tier.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-2">
                        <CheckIcon className="h-5 w-5 text-green-500" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardItem>
                <div className="flex justify-between items-center mt-8">
                  <CardItem
                    translateZ={20}
                    className="w-full"
                  >
                    <Button 
                      size="lg"
                      className="w-full bg-[#0056B3] text-white hover:bg-[#FFD700] hover:text-black transition-all 
                        duration-500 relative overflow-hidden group px-8 py-6 text-lg hover:shadow-lg 
                        hover:shadow-yellow-200/50 transform hover:-translate-y-1"
                      onClick={() => window.open(tier.link, '_blank')}
                    >
                      <span className="relative z-10">Join Now</span>
                      <div className="absolute inset-0 bg-[#FFD700] transform translate-y-full 
                        transition-transform duration-500 group-hover:translate-y-0" />
                    </Button>
                  </CardItem>
                </div>
              </CardBody>
            </CardContainer>
          ))}
        </div>
        <div className="mt-12 text-center max-w-3xl">
          <h3 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">Additional Membership Benefits</h3>
          <ul className="text-left">
            {additionalBenefits.map((benefit, index) => (
              <li key={index} className="flex items-start gap-2 mb-2">
                <CheckIcon className="h-5 w-5 text-green-500 mt-1" />
                <span className="text-gray-600 dark:text-gray-300">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Plans;

