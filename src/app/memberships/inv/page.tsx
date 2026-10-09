"use client";

import About from "../components/about";
import AboutInvMembershipAlt from "../components/about_inv";
import Body from "../components/body";
import Hero from "../components/Hero";
import HistoryINV from "../components/history";

const Page = () => {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background to-background/80">
      <Hero />
      <About />
      <AboutInvMembershipAlt />
      <HistoryINV />
      <Body />
    </main>
  );
};

export default Page;
