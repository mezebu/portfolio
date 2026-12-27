"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

/** Slides its children up into view. Wrap in `overflow: hidden` to mask them. */
const SlideUp = ({ children }: { children: ReactNode }) => (
  <motion.div
    initial={{ y: "100%" }}
    animate={{ y: 0 }}
    transition={{ duration: 1, delay: 1 }}
  >
    {children}
  </motion.div>
);

export default SlideUp;
