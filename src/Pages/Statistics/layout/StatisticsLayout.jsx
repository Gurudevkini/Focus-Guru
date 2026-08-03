import React from 'react';
import { motion } from 'framer-motion';
import { fadeAnimation } from '../animations/fade';
import NavBar from '../../../Component/NavBar'; 

const StatisticsLayout = ({ header, content }) => (
  <div className="min-h-screen bg-[#0a0a0a] text-white overflow-x-hidden">
    <NavBar />
    
    {/* Background elements */}
    <div className="fixed inset-0 bg-[#0d0d0d] z-0 pointer-events-none" />
    <div className="fixed inset-0 bg-[radial-gradient(white_1px,transparent_1px)] [background-size:16px_16px] opacity-10 z-0 pointer-events-none" />
    <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(0,0,0,0.5))]" aria-hidden="true" />
    
    {/* Main Content */}
    <motion.main 
      {...fadeAnimation}
      className="relative z-10 pt-28 pb-16 w-full"
    >
      {header}
      {content}
    </motion.main>
  </div>
);
export default StatisticsLayout;
