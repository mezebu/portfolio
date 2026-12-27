import type { ReactNode } from "react";
import { motion } from "motion/react";

interface AnimateDividerProps {
  children: ReactNode;
  delay?: number;
}

const AnimateDivider = ({ children, delay }: AnimateDividerProps) => {
  return (
    <motion.div
      initial={{ scaleX: 0, originX: 0 }}
      animate={{ scaleX: 1, originX: 0 }}
      transition={{ duration: 1, delay: delay }}
    >
      {children}
    </motion.div>
  );
};

export default AnimateDivider;
