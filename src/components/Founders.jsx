import { motion } from 'framer-motion';

export default function Founders() {
  const founders = [
    { name: "Chris Kobby", img: "founder1.png", position: "FOUNDER" },
    { name: "Evans Ampadu", img: "founder2.png", position: "PATRON" },
    { name: "Andy Koomson", img: "founder3.png", position: "BRANCH MANAGER" },
  ];

  // Animation variants
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 50 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const imageHover = {
    scale: 1.03,
    transition: { duration: 0.3 }
  };

  const infoHover = {
    y: -10,
    transition: { duration: 0.3 }
  };

  return (
    <section id="founders" className="py-12 px-0 sm:px-4 md:px-20 bg-white w-full pb-14 mb-5">
      <div className="container mx-auto px-4">
        <motion.h3 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-sm text-yellow-600 mb-6"
        >
          Our Founders
        </motion.h3>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full"
        >
          {founders.map((f, i) => (
            <motion.div
              key={i}
              variants={item}
              whileHover="hover"
              className="relative w-full h-full sm:h-[400px] md:h-[470px] overflow-hidden rounded-lg"
            >
              <motion.div
                whileHover={imageHover}
                className="w-full h-full"
              >
                <img
                  src={`/assets/${f.img}`}
                  alt={f.name}
                  className="w-full h-full object-cover object-center"
                />
              </motion.div>

              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="absolute inset-0 flex items-end justify-center p-6"
              >
                <motion.div 
                  whileHover={infoHover}
                  className="backdrop-blur-md bg-white/10 px-6 py-4 rounded-lg text-white text-center border border-white/20"
                >
                  <p className="text-xs text-black font-semibold tracking-widest">{f.position}</p>
                  <h4 className="text-sm font-light">{f.name}</h4>
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}