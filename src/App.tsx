/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { useState } from 'react';
import { Navbar, Hero } from './components/sections/Hero';
import { About, Projects } from './components/sections/PortfolioContent';
import {
  Services,
  ValueBenefits,
  Testimonials,
  Approach,
  Partnerships,
} from './components/sections/ProfessionalDetails';
import { Contact, Footer } from './components/sections/FooterContact';
import { ChatbotWidget } from './components/ui/ChatbotWidget';

export default function App() {
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);

  return (
    <div className="bg-slate-950 min-h-screen relative overflow-x-hidden">
      <div className="immersive-bg" />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Navbar />
        <main>
          <Hero />
          <Services onOpenChatbot={() => setIsChatbotOpen(true)} />
          <ValueBenefits />
          <Projects />
          <Testimonials />
          <Approach />
          <About />
          <Partnerships />
          <Contact />
        </main>
        <Footer />
      </motion.div>

      <ChatbotWidget
        isOpen={isChatbotOpen}
        onOpen={() => setIsChatbotOpen(true)}
        onClose={() => setIsChatbotOpen(false)}
      />
    </div>
  );
}
