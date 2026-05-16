import { motion } from "framer-motion";

export default function Loader() {
  return (
    <motion.div
      className="loading-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.7, ease: "easeInOut" } }}
    >
      <motion.div
        className="text-center"
        initial={{ y: 18, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="mx-auto mb-5 grid h-16 w-16 place-items-center border border-[#b47a2a55] bg-[#fffaf1]/60 shadow-[0_20px_60px_rgba(141,94,33,.18)]">
          <span className="font-heading gold-text text-4xl leading-none">N</span>
        </div>
        <p className="loading-mark font-heading gold-text text-3xl sm:text-4xl">
          NAZAKAT
        </p>
        <div className="mx-auto mt-5 h-px w-40 overflow-hidden bg-[#b47a2a33]">
          <motion.div
            className="h-full bg-[#b47a2a]"
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{ duration: 1.1, ease: "easeInOut", repeat: Infinity }}
          />
        </div>
        <p className="mt-4 text-xs font-bold uppercase tracking-[0.22em] text-[#8c5f35]">
          Baby Nazariya Jewellery
        </p>
      </motion.div>
    </motion.div>
  );
}
