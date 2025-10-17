"use client";

import { motion } from "framer-motion";

export default function MetabaseEmbed() {
  const metabaseUrl = process.env.NEXT_PUBLIC_METABASE_URL;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full h-full rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl backdrop-blur-xl bg-slate-900/40"
    >
      <iframe
        src={metabaseUrl}
        frameBorder="0"
        width="100%"
        height="100%"
        allowTransparency
        className="w-full h-full"
      />
    </motion.div>
  );
}
