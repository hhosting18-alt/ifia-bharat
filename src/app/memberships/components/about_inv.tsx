'use client'

import React from "react";
import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'

const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
}

const AboutInvMembershipAlt = () => {
    const context = `INV members constitute an elite group of inventors who have
earned the prestigious INV title through demonstrated excellence in innovation. This
recognition system has been established to address a critical gap in professional
recognition for inventors who contribute significantly to the knowledge economy and
enhance the public repository of technological advancement.`

    return (
        <section className="py-20 px-4 bg-gray-100">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={cardVariants}
                transition={{ duration: 0.5 }}
                className="py-20 px-4 bg-gray-100 flex justify-center items-center"
            >
                <h2 className="text-4xl font-bold text-gray-800">
                    About INV Membership
                </h2>
            </motion.div>
            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={cardVariants}
                    transition={{ duration: 0.5 }}
                >
                    <Card className="h-full hover:shadow-lg transition-shadow">
                        <CardContent className="p-8 text-lg text-gray-700 leading-relaxed">
                            {context}
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        </section>
    );
};

export default AboutInvMembershipAlt;
