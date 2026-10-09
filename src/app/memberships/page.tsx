/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import Plans from "./components/plans";
import { useState, useEffect } from "react";

const testimonials = [
  {
    id: 1,
    quote:
      "Joining IFIA Bharat has been a game-changer for my startup. The networking opportunities and mentorship have been invaluable.",
    name: "Priya Sharma",
    designation: "Founder, EcoTech Solutions",
    src: "/placeholder-1.svg?height=500&width=500",
  },
  {
    id: 2,
    quote:
      "The Edge Membership opened doors I never knew existed. It's been crucial for my academic and professional growth.",
    name: "Rahul Patel",
    designation: "PhD Candidate, IIT Delhi",
    src: "/placeholder-2.svg?height=500&width=500",
  },
  {
    id: 3,
    quote:
      "As a Professional Member, I've seen firsthand how IFIA Bharat is shaping the future of innovation in India.",
    name: "Dr. Anjali Desai",
    designation: "Director of Innovation, TechForward Institute",
    src: "/placeholder-3.svg?height=500&width=500",
  },
];

const Page = () => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground pt-80">
      <div className="w-full max-w-6xl mx-auto text-center">
        <div className="space-y-12 md:space-y-16 lg:space-y-20">
          <div className="container mx-auto px-4 py-10 md:py-16 space-y-10 md:space-y-14 text-center">
            <div className="mt-12 md:mt-16 relative">
              <Plans />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
