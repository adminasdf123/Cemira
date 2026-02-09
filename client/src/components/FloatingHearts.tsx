import { motion } from "framer-motion";

export function FloatingHearts() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {Array.from({ length: 15 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-pink-200/30 text-4xl sm:text-6xl"
          initial={{
            y: "110vh",
            x: Math.random() * 100 + "vw",
            opacity: 0,
            scale: 0.5,
          }}
          animate={{
            y: "-10vh",
            opacity: [0, 1, 1, 0],
            scale: 1,
            rotate: [0, 20, -20, 0],
          }}
          transition={{
            duration: Math.random() * 10 + 15,
            repeat: Infinity,
            delay: Math.random() * 20,
            ease: "linear",
          }}
        >
          ❤
        </motion.div>
      ))}
    </div>
  );
}
