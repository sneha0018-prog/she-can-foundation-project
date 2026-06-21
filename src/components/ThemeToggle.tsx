import { motion } from "motion/react";
import { Sun, Moon } from "lucide-react";

interface ThemeToggleProps {
  darkMode: boolean;
  onToggle: () => void;
}

export default function ThemeToggle({ darkMode, onToggle }: ThemeToggleProps) {
  return (
    <motion.button
      id="theme-toggle-button"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onToggle}
      className={`fixed top-6 right-6 z-50 flex items-center justify-center w-12 h-12 rounded-full cursor-pointer shadow-lg border backdrop-blur-md transition-colors duration-300 ${
        darkMode
          ? "bg-slate-900/80 border-slate-700 text-amber-400 hover:bg-slate-800"
          : "bg-white/80 border-stone-200 text-stone-700 hover:bg-stone-50"
      }`}
      aria-label="Toggle theme mode"
    >
      <motion.div
        initial={false}
        animate={{ rotate: darkMode ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
      >
        {darkMode ? <Sun size={20} /> : <Moon size={20} />}
      </motion.div>
    </motion.button>
  );
}
