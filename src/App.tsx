import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Sparkles, GraduationCap, Users2, ShieldAlert, HeartHandshake, BookOpen, Users, Building2, Phone, Mail, Instagram, Linkedin, MapPin } from "lucide-react";
import ThemeToggle from "./components/ThemeToggle";
import InteractivePanel from "./components/InteractivePanel";

const logoImage = "/src/assets/images/she_can_user_logo_1781869161944.jpg";
const handsImage = "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1440,h=756,fit=crop,f=jpeg/Aq2NJ23MzBH2rx2j/1682903597510-ALpXVB4MoOSZr2xW.jpg";

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    // Check if user has previously set a preference or defaults to light mode
    return false;
  });
  const [isPanelOpen, setIsPanelOpen] = useState<boolean>(false);
  const [activeImpact, setActiveImpact] = useState<"community" | "volunteers" | "programs" | "partners">("community");

  // Apply transition styles to body on mount
  useEffect(() => {
    const body = document.body;
    if (darkMode) {
      body.classList.add("dark");
      body.style.backgroundColor = "#0b0f19";
    } else {
      body.classList.remove("dark");
      body.style.backgroundColor = "#faf9f6";
    }
  }, [darkMode]);

  return (
    <div className={`min-h-screen font-sans antialiased overflow-x-hidden transition-colors duration-500 relative selection:bg-[#FF7F66]/20 selection:text-[#FF7F66] ${
      darkMode ? "bg-slate-950 text-slate-100" : "bg-[#faf9f6] text-stone-800"
    }`}>
      
      {/* Dynamic Ambient Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {/* Soft floating blur circles representing education and light */}
        <motion.div
          animate={{
            x: [0, 40, -40, 0],
            y: [0, -40, 30, 0],
            scale: [1, 1.15, 0.9, 1],
          }}
          transition={{
            duration: 16,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className={`absolute top-[15%] left-[10%] w-[350px] h-[350px] rounded-full blur-[90px] opacity-20 ${
            darkMode ? "bg-emerald-500" : "bg-rose-300"
          }`}
        />
        <motion.div
          animate={{
            x: [0, -30, 50, 0],
            y: [0, 30, -50, 0],
            scale: [1, 0.9, 1.1, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className={`absolute bottom-[20%] right-[15%] w-[400px] h-[400px] rounded-full blur-[100px] opacity-25 ${
            darkMode ? "bg-rose-600" : "bg-amber-100"
          }`}
        />
        
        {/* Creative dotted geometric grid overlays for a premium editorial design */}
        <svg className="absolute top-10 right-10 w-48 h-48 opacity-10" width="100" height="100" viewBox="0 0 100 100" fill="currentColor">
          <pattern id="pattern-dots" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.5" className={darkMode ? "fill-teal-400" : "fill-[#FF7F66]"} />
          </pattern>
          <rect width="100" height="100" fill="url(#pattern-dots)" />
        </svg>
      </div>

      {/* Header Navigation with NGO Name */}
      <header className={`w-full py-6 px-6 md:px-12 fixed top-0 z-40 backdrop-blur-md transition-all duration-300 ${
        darkMode ? "bg-slate-950/60 border-b border-slate-900/50" : "bg-[#faf9f6]/60 border-b border-stone-200/20"
      }`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2.5"
          >
            <div className="w-10 h-10 rounded-full overflow-hidden border border-[#FF7F66]/30 shadow-md shadow-[#FF7F66]/10 flex items-center justify-center bg-white">
              <img
                src={logoImage}
                alt="She Can Foundation Logo"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-serif text-lg font-bold tracking-[0.12em] uppercase">
              She Can Foundation
            </span>
          </motion.div>

          {/* Sun & Moon Theme controller */}
          <ThemeToggle darkMode={darkMode} onToggle={() => setDarkMode(!darkMode)} />
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-6 md:px-12 pt-32 pb-24 relative z-10 flex flex-col justify-center min-h-[calc(100vh-140px)]">
        
        {/* Modern Asymmetric Split Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Vision Statement (One Heading), About Section, and One Core Button */}
          <div className="lg:col-span-7 flex flex-col space-y-8 select-none">
            
            <div className="space-y-4">
              {/* Premium micro badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-semibold tracking-wider uppercase backdrop-blur-sm self-start"
                style={{
                  borderColor: darkMode ? "rgba(226, 117, 95, 0.3)" : "rgba(255, 127, 102, 0.2)",
                  color: darkMode ? "#FF947A" : "#FF7F66",
                  backgroundColor: darkMode ? "rgba(255, 127, 102, 0.05)" : "rgba(255, 127, 102, 0.04)"
                }}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Empowering Global Communities Since 2019</span>
              </motion.div>

              {/* Exact One Heading required */}
              <motion.h1
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold tracking-tight leading-[1.1]"
              >
                Empowering women and <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-[#FF7F66]">transforming lives</span>
              </motion.h1>
            </div>

            {/* About Section narrative mapping */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className={`space-y-6 text-base md:text-lg leading-relaxed ${
                darkMode ? "text-slate-350" : "text-stone-650"
              }`}
            >
              <p>
                <strong className="font-semibold text-rose-500 dark:text-[#FF947A]">She Can Foundation</strong> is a global non-profit movement dedicated to amplifying female leadership, expanding educational access, and pioneering sustainable social growth across the world. Through scalable digital academies, verified local mentorship networks, and comprehensive resources, we empower girls and women to break systemic barriers, discover their full potential, and design bright, thriving futures.
              </p>
              <p>
                Our vision spans continents: to build a deeply connected, collaborative ecosystem where every girl has the tools to inspire, innovate, and lead. By uniting world-class mentors, passionate volunteers, and global partner organizations, She Can Foundation turns potential into active leadership, because when a woman succeeds, she elevates entire societies.
              </p>
            </motion.div>

            {/* Exact One Action Button required */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="pt-4"
            >
              <motion.button
                id="one-cta-pledge-trigger"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setIsPanelOpen(true)}
                className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-rose-500 via-[#FF7F66] to-amber-500 text-white font-bold rounded-2xl shadow-xl shadow-[#FF7F66]/20 text-md tracking-wide hover:shadow-2xl cursor-pointer group transition-all"
              >
                <span>Join Our Movement</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
              </motion.button>
            </motion.div>

            {/* Interactive "Our Impact" Section */}
            <div className="pt-10 border-t border-stone-200/55 dark:border-slate-800/80 space-y-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#FF7F66] animate-pulse" />
                  <h3 className="text-sm font-serif font-bold uppercase tracking-wider text-stone-900 dark:text-slate-200">Our Impact</h3>
                </div>
                <span className="text-[10px] font-mono bg-[#FF7F66]/10 text-[#FF7F66] dark:text-[#FF947A] px-2 py-0.5 rounded-full font-semibold uppercase animate-pulse">
                  Click to Explore
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                {/* Community Members */}
                <motion.div
                  whileHover={{ scale: 1.025, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setActiveImpact("community")}
                  className={`p-3.5 rounded-xl border text-left cursor-pointer transition-all duration-300 relative overflow-hidden group ${
                    activeImpact === "community"
                      ? darkMode
                        ? "bg-slate-900 border-[#FF7F66] shadow-md shadow-[#FF7F66]/5"
                        : "bg-rose-50/50 border-[#FF7F66] shadow-sm"
                      : darkMode
                      ? "bg-slate-950/40 border-slate-900 hover:border-slate-800 hover:bg-slate-900/40"
                      : "bg-[#faf9f6]/95 border-stone-200/70 hover:border-[#FF7F66]/40 hover:bg-white"
                  }`}
                >
                  <div className="flex flex-col gap-2.5">
                    <div className={`p-2 w-fit rounded-lg transition-colors ${
                      activeImpact === "community" ? "bg-rose-500/10 text-rose-500" : "bg-stone-500/10 text-stone-500 dark:text-slate-400"
                    }`}>
                      <Users className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xs leading-none">Community Members</h4>
                      <p className="text-[10px] text-stone-500 dark:text-slate-400 mt-1">Growing Every Day</p>
                    </div>
                  </div>
                  {activeImpact === "community" && (
                    <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-[#FF7F66]" />
                  )}
                </motion.div>

                {/* Volunteers */}
                <motion.div
                  whileHover={{ scale: 1.025, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setActiveImpact("volunteers")}
                  className={`p-3.5 rounded-xl border text-left cursor-pointer transition-all duration-300 relative overflow-hidden group ${
                    activeImpact === "volunteers"
                      ? darkMode
                        ? "bg-slate-900 border-[#FF7F66] shadow-md shadow-[#FF7F66]/5"
                        : "bg-rose-50/50 border-[#FF7F66] shadow-sm"
                      : darkMode
                      ? "bg-slate-950/40 border-slate-900 hover:border-slate-800 hover:bg-slate-900/40"
                      : "bg-[#faf9f6]/95 border-stone-200/70 hover:border-[#FF7F66]/40 hover:bg-white"
                  }`}
                >
                  <div className="flex flex-col gap-2.5">
                    <div className={`p-2 w-fit rounded-lg transition-colors  ${
                      activeImpact === "volunteers" ? "bg-emerald-500/10 text-emerald-500" : "bg-stone-500/10 text-stone-500 dark:text-slate-400"
                    }`}>
                      <HeartHandshake className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xs leading-none">Volunteers</h4>
                      <p className="text-[10px] text-stone-500 dark:text-slate-400 mt-1">Dedicated Changemakers</p>
                    </div>
                  </div>
                  {activeImpact === "volunteers" && (
                    <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  )}
                </motion.div>

                {/* Programs */}
                <motion.div
                  whileHover={{ scale: 1.025, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setActiveImpact("programs")}
                  className={`p-3.5 rounded-xl border text-left cursor-pointer transition-all duration-300 relative overflow-hidden group ${
                    activeImpact === "programs"
                      ? darkMode
                        ? "bg-slate-900 border-[#FF7F66] shadow-md shadow-[#FF7F66]/5"
                        : "bg-rose-50/50 border-[#FF7F66] shadow-sm"
                      : darkMode
                      ? "bg-slate-950/40 border-slate-900 hover:border-slate-800 hover:bg-slate-900/40"
                      : "bg-[#faf9f6]/95 border-stone-200/70 hover:border-[#FF7F66]/40 hover:bg-white"
                  }`}
                >
                  <div className="flex flex-col gap-2.5">
                    <div className={`p-2 w-fit rounded-lg transition-colors  ${
                      activeImpact === "programs" ? "bg-amber-500/10 text-amber-500" : "bg-stone-500/10 text-stone-500 dark:text-slate-400"
                    }`}>
                      <BookOpen className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xs leading-none">Programs</h4>
                      <p className="text-[10px] text-stone-500 dark:text-slate-400 mt-1">Education & Awareness</p>
                    </div>
                  </div>
                  {activeImpact === "programs" && (
                    <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-amber-500" />
                  )}
                </motion.div>

                {/* Partners */}
                <motion.div
                  whileHover={{ scale: 1.025, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setActiveImpact("partners")}
                  className={`p-3.5 rounded-xl border text-left cursor-pointer transition-all duration-300 relative overflow-hidden group ${
                    activeImpact === "partners"
                      ? darkMode
                        ? "bg-slate-900 border-[#FF7F66] shadow-md shadow-[#FF7F66]/5"
                        : "bg-rose-50/50 border-[#FF7F66] shadow-sm"
                      : darkMode
                      ? "bg-slate-950/40 border-slate-900 hover:border-slate-800 hover:bg-slate-900/40"
                      : "bg-[#faf9f6]/95 border-stone-200/70 hover:border-[#FF7F66]/40 hover:bg-white"
                  }`}
                >
                  <div className="flex flex-col gap-2.5">
                    <div className={`p-2 w-fit rounded-lg transition-colors  ${
                      activeImpact === "partners" ? "bg-teal-500/10 text-teal-500" : "bg-stone-500/10 text-stone-500 dark:text-slate-400"
                    }`}>
                      <Building2 className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xs leading-none">Partners</h4>
                      <p className="text-[10px] text-stone-500 dark:text-slate-400 mt-1">Supporting Our Mission</p>
                    </div>
                  </div>
                  {activeImpact === "partners" && (
                    <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-teal-500" />
                  )}
                </motion.div>
              </div>

              {/* Interactive Info Drawer Area */}
              <motion.div
                layout
                animate={{ opacity: 1, scale: 1 }}
                initial={{ opacity: 0, scale: 0.95 }}
                className={`p-4 rounded-xl border text-xs leading-relaxed flex items-start gap-3 transition-colors ${
                  darkMode 
                    ? "bg-slate-950/80 border-slate-900 text-slate-350" 
                    : "bg-stone-50/80 border-stone-100 text-stone-650"
                }`}
              >
                {activeImpact === "community" && (
                  <>
                    <Users className="w-5 h-5 text-rose-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-stone-900 dark:text-white mb-1">Our Global Sisterhood</p>
                      <p>With thousands of active members, She Can Foundation fosters a safe, encouraging space where girls and women meet daily to share opportunities, network, and grow together.</p>
                    </div>
                  </>
                )}
                {activeImpact === "volunteers" && (
                  <>
                    <HeartHandshake className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-stone-900 dark:text-white mb-1">Uniting Passionate Leaders</p>
                      <p>Our dedicated volunteers drive real change on the ground. From academic mentoring to event operations, they contribute invaluable time and expertise to lift women up.</p>
                    </div>
                  </>
                )}
                {activeImpact === "programs" && (
                  <>
                    <BookOpen className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-stone-900 dark:text-white mb-1">Tailored Educational Outreaches</p>
                      <p>We craft high-touch workshops covering digital literacy, dynamic leadership skills, confidence building, and professional development designed to equip women for active leadership.</p>
                    </div>
                  </>
                )}
                {activeImpact === "partners" && (
                  <>
                    <Building2 className="w-5 h-5 text-teal-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-stone-900 dark:text-white mb-1">Synergies with Global Visionaries</p>
                      <p>By teaming up with leading corporate sponsors, civic bodies, and regional NGOs, we securely multiply our collective reach to execute sustainable social growth programs.</p>
                    </div>
                  </>
                )}
              </motion.div>

            </div>

          </div>

          {/* Right Column: Exact One Image with outstanding geometric styling and layered backdrop */}
          <div className="lg:col-span-5 flex justify-center items-center relative select-none">
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, rotate: 1 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="relative w-full max-w-[440px] aspect-[4/3] lg:aspect-[1/1] xl:aspect-[4/5] rounded-3xl"
            >
              
              {/* Outer decorative neon outline layer */}
              <div className="absolute -inset-2.5 rounded-[34px] border border-dashed border-[#FF7F66]/30 dark:border-[#FF947A]/20 pointer-events-none -rotate-2 scale-[1.02]" />

              {/* Decorative behind card background gradient matching the illustration palette */}
              <div className={`absolute inset-4 rounded-[28px] transform translate-y-4 translate-x-4 -rotate-1 z-0 transition-colors ${
                darkMode ? "bg-slate-900 border border-slate-800/90" : "bg-white border border-stone-200/50"
              }`} />
              
              {/* Main image container with active community service representation */}
              <div className="w-full h-full relative z-10 overflow-hidden rounded-[28px] shadow-2xl group border-[6px] border-white dark:border-slate-900 bg-slate-950">
                <img
                  src={handsImage}
                  alt="Compassionate young female volunteers inside a humble community home rendering care and social aid"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-105"
                />
              </div>

            </motion.div>

          </div>

        </div>

      </main>

      {/* Stateful Drawer overlay sheet for calculated action pledge */}
      <InteractivePanel 
        isOpen={isPanelOpen} 
        onClose={() => setIsPanelOpen(false)} 
        darkMode={darkMode}
      />

      {/* Footer conforming perfectly to requested boundaries */}
      <footer className={`w-full pt-16 pb-12 px-6 md:px-12 border-t z-20 relative transition-colors ${
        darkMode ? "bg-slate-950 border-slate-900 text-slate-400" : "bg-stone-50 border-stone-200/50 text-stone-600"
      }`}>
        <div className="max-w-7xl mx-auto animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-12">
            
            {/* Column 1: Brand & Mission */}
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-[#FF7F66]/30 bg-white shadow-md flex items-center justify-center">
                  <img src={logoImage} alt="She Can Foundation Logo" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                </div>
                <span className="font-serif font-black tracking-wider text-stone-900 dark:text-white text-base">
                  She Can Foundation
                </span>
              </div>
              <p className="text-xs leading-relaxed opacity-85">
                Our mission is to empower women and underrepresented girls through high-quality educational modules, technical training, structured mentorship paths, and strong leadership opportunities to craft creative, brave futures.
              </p>
              <div className="flex items-center gap-2 text-[11px] opacity-75">
                <MapPin className="w-3.5 h-3.5 text-[#FF7F66]" />
                <span>Delhi, India</span>
              </div>
            </div>

            {/* Column 2: Contact Channels */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-stone-900 dark:text-white pb-1 border-b border-stone-200 dark:border-slate-800">
                Contact Channels
              </h4>
              <ul className="space-y-3 text-xs">
                <li>
                  <a 
                    href="tel:+918283841830"
                    className="flex items-center gap-2.5 hover:text-[#FF7F66] transition-colors group"
                    id="footer-phone-link"
                  >
                    <div className="w-7 h-7 rounded-lg bg-stone-100 dark:bg-slate-900 flex items-center justify-center group-hover:bg-[#FF7F66]/10 transition-colors">
                      <Phone className="w-3.5 h-3.5 text-[#FF7F66]" />
                    </div>
                    <span>+91- 8283841830</span>
                  </a>
                </li>
                <li>
                  <a 
                    href="mailto:president@shecanfoundation.org"
                    className="flex items-center gap-2.5 hover:text-[#FF7F66] transition-colors group"
                    id="footer-president-email"
                  >
                    <div className="w-7 h-7 rounded-lg bg-stone-100 dark:bg-slate-900 flex items-center justify-center group-hover:bg-[#FF7F66]/10 transition-colors">
                      <Mail className="w-3.5 h-3.5 text-[#FF7F66]" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[10px] opacity-60 uppercase tracking-widest font-mono">Administration</span>
                      <span>president@shecanfoundation.org</span>
                    </div>
                  </a>
                </li>
                <li>
                  <a 
                    href="mailto:career@shecanfoundation.org"
                    className="flex items-center gap-2.5 hover:text-[#FF7F66] transition-colors group"
                    id="footer-career-email"
                  >
                    <div className="w-7 h-7 rounded-lg bg-stone-100 dark:bg-slate-900 flex items-center justify-center group-hover:bg-[#FF7F66]/10 transition-colors">
                      <Mail className="w-3.5 h-3.5 text-[#FF7F66]" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[10px] opacity-60 uppercase tracking-widest font-mono">Internships & Careers</span>
                      <span>career@shecanfoundation.org</span>
                    </div>
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Connect with Us */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-stone-900 dark:text-white pb-1 border-b border-stone-200 dark:border-slate-800">
                Connect with Us
              </h4>
              <p className="text-xs opacity-75">
                Join our updates, follow program milestones, and support our community across social networks.
              </p>
              <div className="flex flex-col gap-2">
                <a 
                  href="https://www.instagram.com/shecanfoundation.ngo" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs hover:text-[#FF7F66] transition-colors group"
                  id="footer-instagram-link"
                >
                  <Instagram className="w-4 h-4 text-[#FF1166]" />
                  <span>@shecanfoundation.ngo</span>
                </a>
                <a 
                  href="https://www.linkedin.com/company/shecanfoundation" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs hover:text-[#FF7F66] transition-colors group"
                  id="footer-linkedin-link"
                >
                  <Linkedin className="w-4 h-4 text-[#0077B5]" />
                  <span>She Can Foundation | LinkedIn</span>
                </a>
              </div>
            </div>

          </div>

          {/* Copyright Section with Registration Details */}
          <div className="pt-8 border-t border-stone-200 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between text-center md:text-left gap-4">
            <p className="text-[11px] opacity-70">
              © {new Date().getFullYear()} <strong>She Can Foundation</strong>. All Rights Reserved.
            </p>
            <p className="text-[11px] opacity-75 font-sans font-semibold text-rose-500 dark:text-[#FF947A]">
              Delhi, India (Registered under the Indian Societies Registration Act of 1860)
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}
