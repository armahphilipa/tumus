import { motion } from 'framer-motion';

export default function Community() {
  // Animation variants
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemFromLeft = {
    hidden: { opacity: 0, x: -50 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const itemFromRight = {
    hidden: { opacity: 0, x: 50 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const fadeIn = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: {
        duration: 0.8
      }
    }
  };

  return (
    <section id="community" className="bg-green-50 py-12 px-4 sm:px-6 lg:px-16 xl:px-20 pb-[150px] md:pb-[250px]">
      <div className="max-w-7xl mx-auto">
        <motion.h3 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeIn}
          className="text-sm text-yellow-600 mb-4 sm:mb-6"
        >
          Blog
        </motion.h3>
        
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={container}
          className="flex flex-col lg:flex-row gap-8 xl:gap-12 items-center"
        >
          {/* Image - Animated from left */}
          <motion.div 
            variants={itemFromLeft}
            className="w-full lg:w-1/2 overflow-hidden rounded-lg shadow-md"
          >
            <motion.img 
              src="/assets/community.png" 
              alt="Community activities"
              className="w-full h-auto object-cover"
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.3 }}
            />
          </motion.div>

          {/* Content - Animated from right */}
          <motion.div 
            variants={itemFromRight}
            className="w-full lg:w-1/2 space-y-4 sm:space-y-6"
          >
            <motion.h2 
              variants={fadeIn}
              className="text-xl sm:text-2xl md:text-3xl font-semibold leading-tight"
            >
              Communal Labour Around Sekondi-Takoradi
            </motion.h2>
            
            <motion.p 
              variants={fadeIn}
              className="text-sm sm:text-base text-gray-700 leading-relaxed"
            >
              Welcome to the Tumus — Sekondi-Takoradi's most enchanting masquerade experience! Step into a world where mystery, elegance, and vibrant celebration converge. Our community events bring together people from all walks of life to celebrate our rich cultural heritage.
            </motion.p>

            <motion.button 
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 5px 15px rgba(234, 179, 8, 0.3)"
              }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
              className="mt-4 sm:mt-6 text-sm sm:text-base px-6 py-2 sm:px-8 sm:py-3 rounded-lg border-2 border-yellow-500 text-yellow-600 hover:bg-yellow-500 hover:border-yellow-500 hover:text-white transition-colors duration-300"
            >
              Read More
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}