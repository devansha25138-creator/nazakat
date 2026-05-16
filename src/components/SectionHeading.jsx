import { motion } from "framer-motion";

export default function SectionHeading({
  eyebrow,
  title,
  copy,
  align = "center",
  className = "",
}) {
  const isCenter = align === "center";

  return (
    <motion.div
      className={`${isCenter ? "mx-auto text-center" : ""} max-w-3xl ${className}`}
      initial={{ y: 28, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
    >
      {eyebrow && (
        <div
          className={`mb-4 flex items-center gap-3 ${isCenter ? "justify-center" : ""}`}
        >
          <span className="h-px w-10 bg-[#b47a2a66]" />
          <p className="text-xs font-bold uppercase tracking-[0.26em] text-[#9b671e]">
            {eyebrow}
          </p>
          <span className="h-px w-10 bg-[#b47a2a66]" />
        </div>
      )}
      <h2 className="font-heading text-balance text-[clamp(2.25rem,5vw,5.3rem)] font-medium leading-[0.95] text-[#2d2016]">
        {title}
      </h2>
      {copy && (
        <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#6f5948] sm:text-lg">
          {copy}
        </p>
      )}
    </motion.div>
  );
}
