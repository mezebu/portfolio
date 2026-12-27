import Image from "next/image";
import { motion } from "motion/react";

import type { Project } from "@/data/projects";

const ProjectCard = ({ title, image }: Pick<Project, "title" | "image">) => {
  return (
    <motion.div
      initial={{ y: 10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      style={{ height: "100%" }}
    >
      <Image
        src={image}
        alt={`${title} screenshot`}
        sizes="(max-width: 900px) 100vw, 560px"
        style={{ width: "100%", height: "auto" }}
      />
    </motion.div>
  );
};

export default ProjectCard;
