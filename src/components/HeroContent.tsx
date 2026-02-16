import { motion } from 'framer-motion';

export default function HeroContent() {
  return (
    <div className="relative z-10 flex flex-col justify-center h-full px-8 md:px-16 lg:px-24 max-w-2xl">
      {/* Overline */}
      <motion.p
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="font-ui text-xs tracking-[0.4em] text-gold-light uppercase mb-6"
      >
        Collection Privée
      </motion.p>

      {/* Main title */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.4 }}
        className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-[0.95] mb-4"
      >
        <span className="text-gold-gradient">ESSENCE</span>
        <br />
        <span className="text-foreground">OF ROYALTY</span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.7 }}
        className="font-body text-xl md:text-2xl text-champagne tracking-[0.15em] mb-6"
      >
        Luxury Redefined
      </motion.p>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="font-body text-base md:text-lg text-muted-foreground leading-relaxed mb-10 max-w-md"
      >
        An exquisite fusion of rare oud, Damask rose, and golden amber. 
        Crafted for those who command presence without speaking.
      </motion.p>

      {/* Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.1 }}
        className="flex flex-wrap gap-4"
      >
        <button className="btn-gold rounded-sm">
          Buy Now
        </button>
        <button className="btn-glass rounded-sm">
          Discover Fragrance
        </button>
      </motion.div>
    </div>
  );
}
