"use client";

import { motion } from "framer-motion";

export default function Privacy() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
      },
    },
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 overflow-auto">
      <motion.div
        className="max-w-4xl mx-auto pb-12"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          className="text-4xl font-bold mb-8 text-center "
          variants={itemVariants}
        >
          Privacy Policy
        </motion.h1>
        <motion.div
          className="bg-white shadow-xl rounded-lg overflow-hidden"
          variants={itemVariants}
        >
          <div className="p-6 sm:p-8 space-y-6">
            <section>
              <h2 className="text-2xl font-semibold mb-4 text-[#0056B3]">
                PRIVACY STATEMENT
              </h2>
              <p>
                When you use the IFIA BHARAT website and services, you trust us
                with your information. This Privacy Policy is meant to help you
                understand what data we collect, why we collect it, and what we
                do with it. This is important; we hope you will take time to
                read it carefully. We will use commercially reasonable efforts
                to keep your Personal Information secure in compliance with this
                Privacy Policy.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4 text-[#0056B3]">
                CONSENT
              </h2>
              <p>
                By using our Site, or providing information on the Site, or
                signing up for our Services including Third-Party Applications,
                you understand and unambiguously consent to the collection, use,
                disclosure and retention of information in India, or any other
                country or territory as decided by IFIA BHARAT administration,
                solely for the purposes set forth in this Privacy Policy. If you
                choose not to provide us with certain information required to
                provide you with various services offered on our Site, you may
                not be able to establish a user account and we may not be able
                to provide you with those services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4 text-[#0056B3]">
                INFORMATION COLLECTION AND USAGE
              </h2>
              <h3 className="text-xl font-medium mb-2">
                What Information Is Collected
              </h3>
              <p>
                As used in this Privacy Policy, &quot;Personal Information&quot;
                means any information about yourself that you may provide to us
                when registering for/using the Site, such as when you sign up
                for a program or enter into a transaction through the Site,
                which may include (but is not limited to) your name, contact
                information, gender, date of birth, occupation, size of
                organization, company&apos;s annual turnover. Please note that
                we endeavor to limit the collection of Personal Information to
                what we need with respect to specific Site activities in order
                to satisfy business, legal, or regulatory requirements.
              </p>
              <p className="mt-4">
                We also collect information when you participate in online
                courses, send us email messages and/or participate in our course
                discussion forums and live webinars. We also collect certain
                usage information about student performance and patterns of
                learning. In addition, we track information indicating, among
                other things, which pages of our Site were visited, the order in
                which they were visited, when they were visited, and which
                hyperlinks and other user interface controls were used.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-medium mb-2">
                How Information is Used
              </h3>
              <p>
                Among other things, we may use the information about you
                collected through the Site (including your Personal Information)
                in connection with the following:
              </p>
              <ul className="list-disc list-inside mt-2 space-y-2">
                <li>To enable the provision and administration the courses.</li>
                <li>
                  For purposes of scientific research, particularly, for
                  example, in the areas of cognitive science and education.
                </li>
                <li>
                  For the purpose for which you specifically provided the
                  information.
                </li>
                <li>
                  To track both individual and aggregate attendance, progress
                  and completion of an online course, and to analyze statistics
                  on student performance and how students learn.
                </li>
                <li>
                  To monitor and detect violations of the academic honor code as
                  well as other misuses and potential misuses of the Site.
                </li>
                <li>
                  To maintain and improve the functioning and security of the
                  Site and our software, systems, and network.
                </li>
              </ul>
            </section>

            <section>
              <h3 className="text-xl font-medium mb-2">
                With Whom Information is Shared
              </h3>
              <p>
                User postings such as comments or other information posted by
                you to our forums, wikis or other areas of the Site designed for
                communications among registered class members may be viewed and
                downloaded by other users who are enrolled in the course. Kindly
                use discretion when deciding whether to post any information
                that can be used to identify you.
              </p>
              <p className="mt-4">
                We may share your information with our faculty and third-party
                recipients for purposes of research. In cases where we share or
                disclose your Personal Information:
              </p>
              <ol className="list-decimal list-inside mt-2 space-y-2">
                <li>We will aim to anonymize data before sharing.</li>
                <li>
                  The third-party recipients are required to handle the Personal
                  Information in a confidential manner and to maintain adequate
                  security to protect the information from loss, misuse,
                  unauthorized access or disclosure, alteration, and
                  destruction.
                </li>
                <li>
                  We will only disclose and share the Personal Information that
                  is required by the third party to fulfil the purpose stated at
                  the time of collection.
                </li>
              </ol>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4 text-[#0056B3]">
                INFORMATION SECURITY
              </h2>
              <p>
                IFIA BHARAT will protect Personal Information in its possession
                or control. This is done through a variety of privacy and
                security policies, processes, and procedures, including
                administrative, physical, and technical safeguards that
                reasonably and appropriately protect the confidentiality,
                integrity, and availability of the Personal Information that it
                creates, receives, maintains, or transmits. Nonetheless, no
                method of transmission over the Internet, or method of
                electronic storage, is 100% secure; and therefore, IFIA BHARAT
                cannot guarantee its absolute security.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4 text-[#0056B3]">
                OTHER WEBSITES
              </h2>
              <p>
                The Site contains links to websites published by third parties,
                including other content providers. These other websites are not
                under our control, and you acknowledge and agree that we are not
                responsible for the collection and use of your information by
                such websites, unless we have otherwise indicated in this
                Privacy Policy.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4 text-[#0056B3]">
                CONTACTING US
              </h2>
              <p>
                If you have any questions about this privacy statement, the
                practices of this site, or your dealings with this Website,
                please email:{" "}
                <a href="mailto:anand@yenilikfoundation.org" className="text-blue-600">
                anand@yenilikfoundation.org
                </a>
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4 text-[#0056B3]">
                CHANGES TO PRIVACY POLICY
              </h2>
              <p>
                Please note that we reserve the right to review and may make
                changes to this Privacy Policy from time to time. Please be sure
                to return to this page periodically to ensure familiarity with
                the most current version of this Privacy Policy.
              </p>
            </section>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
