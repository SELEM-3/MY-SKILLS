import React from 'react';
import { motion } from 'framer-motion';

const AnimatedLogo = ({ src }) => {
  return (
    <div 
      style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        width: '100%', 
        height: '100%',
        minHeight: '200px' // Ensure some height if not in full screen container
      }}
    >
      {/* Container for the floating effect (y-axis movement) */}
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {/* The image with continuous rotation and hover effects */}
        <motion.img
          src={src}
          alt="Circular Animated Logo"
          style={{ 
            width: '150px', 
            height: '150px', 
            objectFit: 'contain',
            cursor: 'pointer'
          }}
          animate={{ rotate: [0, 360] }}
          transition={{
            rotate: {
              duration: 8,
              repeat: Infinity,
              ease: "linear",
            }
          }}
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.95 }}
        />
      </motion.div>
    </div>
  );
};

export default AnimatedLogo;
