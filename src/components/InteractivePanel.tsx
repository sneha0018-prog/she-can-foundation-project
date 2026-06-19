import { useState, useEffect, useRef, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Sparkles, Heart, Award, ArrowRight, CheckCircle2, CloudDownload } from "lucide-react";

interface InteractivePanelProps {
  isOpen: boolean;
  onClose: () => void;
  darkMode: boolean;
}

const handsImage = "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1440,h=756,fit=crop,f=jpeg/Aq2NJ23MzBH2rx2j/1682903597510-ALpXVB4MoOSZr2xW.jpg";

export default function InteractivePanel({ isOpen, onClose, darkMode }: InteractivePanelProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [userName, setUserName] = useState(""); // Full Name
  const [emailAddress, setEmailAddress] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [city, setCity] = useState("");
  const [occupation, setOccupation] = useState("");
  const [contribution, setContribution] = useState<"Volunteer" | "Attend Events" | "Donate" | "Spread Awareness" | "Skill Mentorship">("Volunteer");
  const [sparkles, setSparkles] = useState<{ id: number; x: number; y: number }[]>([]);

  const handlePledgeSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!userName.trim()) return;
    setStep(2);
    // Trigger confetti sparkles
    triggerSparkles();
  };

  const triggerSparkles = () => {
    const newSparkles = Array.from({ length: 40 }).map((_, i) => ({
      id: Math.random() + i,
      x: Math.random() * 100,
      y: Math.random() * 100,
    }));
    setSparkles(newSparkles);
    setTimeout(() => {
      setSparkles([]);
    }, 4500);
  };

  const handleReset = () => {
    setUserName("");
    setEmailAddress("");
    setPhoneNumber("");
    setCity("");
    setOccupation("");
    setContribution("Volunteer");
    setStep(1);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-stone-900/60 backdrop-blur-sm"
          />

          {/* Drawer container representing an elegant sheet panel */}
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 180 }}
              className={`w-screen max-w-2xl flex flex-col h-full shadow-2xl relative border-l ${
                darkMode ? "bg-slate-900 border-slate-800 text-white" : "bg-[#fdfcfb] border-stone-100 text-stone-800"
              }`}
            >
              {/* Confetti canvas simulation overlay */}
              {sparkles.length > 0 && (
                <div className="absolute inset-0 pointer-events-none z-50 overflow-hidden">
                  {sparkles.map((s) => (
                    <motion.div
                      key={s.id}
                      className="absolute w-3 h-3 rounded-full bg-gradient-to-r"
                      style={{
                        left: `${s.x}%`,
                        top: `${s.y}%`,
                        background: ["#FF7F66", "#2DD4BF", "#A78BFA", "#F59E0B"][Math.floor(Math.random() * 4)],
                      }}
                      initial={{ scale: 0.2, y: 150, opacity: 1, rotate: 0 }}
                      animate={{
                        y: -400,
                        x: (s.x > 50 ? 50 : -50) * Math.random(),
                        opacity: 0,
                        rotate: 360,
                        scale: Math.random() * 1.2 + 0.4,
                      }}
                      transition={{ duration: 1.8 + Math.random() * 1.2, ease: "easeOut" }}
                    />
                  ))}
                </div>
              )}

              {/* Header */}
              <div
                className={`px-6 py-6 border-b flex items-center justify-between ${
                  darkMode ? "border-slate-800 bg-slate-950/40" : "border-stone-100 bg-[#f9f7f4]"
                }`}
              >
                <div className="flex items-center gap-2">
                  <Heart className="h-5 w-5 text-rose-500 animate-pulse" />
                  <span className="font-serif font-semibold tracking-wider text-sm text-[#FF7F66] uppercase">
                    She Can Foundation Action Center
                  </span>
                </div>
                <button
                  id="close-panel-button"
                  onClick={onClose}
                  className={`p-2 rounded-full cursor-pointer transition-colors ${
                    darkMode ? "hover:bg-slate-800 text-slate-400" : "hover:bg-stone-200 text-stone-500"
                  }`}
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Panel body with scroll support */}
              <div className="flex-1 overflow-y-auto px-6 py-8">
                {step === 1 ? (
                  <div className="space-y-8">
                    <div className="space-y-3">
                      <h2 className="text-3xl font-serif font-semibold leading-tight tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-[#FF7F66]">
                        Become a Part of Positive Change
                      </h2>
                      <p className={`text-base leading-relaxed ${darkMode ? "text-slate-300" : "text-stone-600"}`}>
                        Join a growing community of volunteers, supporters, students, and changemakers who are helping empower women through education, skills, and opportunities.
                      </p>
                    </div>

                    <form onSubmit={handlePledgeSubmit} className="space-y-5 text-left">
                      {/* Full Name input */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-semibold uppercase tracking-wider text-rose-500/90 dark:text-[#FF947A]">Full Name</label>
                        <input
                          id="pledge-username-input"
                          type="text"
                          required
                          value={userName}
                          onChange={(e) => setUserName(e.target.value)}
                          placeholder="e.g. Elena Rostova"
                          className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition-all duration-300 ${
                            darkMode
                              ? "bg-slate-950/60 border-slate-800 text-white focus:border-[#FF7F66]/80"
                              : "bg-white border-stone-200 text-stone-950 focus:border-[#FF7F66]"
                          }`}
                        />
                      </div>

                      {/* Email representation info */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-semibold uppercase tracking-wider text-rose-500/90 dark:text-[#FF947A]">Email Address</label>
                        <input
                          type="email"
                          required
                          value={emailAddress}
                          onChange={(e) => setEmailAddress(e.target.value)}
                          placeholder="e.g. elena@example.com"
                          className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition-all duration-300 ${
                            darkMode
                              ? "bg-slate-950/60 border-slate-800 text-white focus:border-[#FF7F66]/80"
                              : "bg-white border-stone-200 text-stone-950 focus:border-[#FF7F66]"
                          }`}
                        />
                      </div>

                      {/* Phone Number info */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-semibold uppercase tracking-wider text-rose-500/90 dark:text-[#FF947A]">Phone Number</label>
                        <input
                          type="tel"
                          required
                          value={phoneNumber}
                          onChange={(e) => setPhoneNumber(e.target.value)}
                          placeholder="e.g. +1 (555) 019-2834"
                          className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition-all duration-300 ${
                            darkMode
                              ? "bg-slate-950/60 border-slate-800 text-white focus:border-[#FF7F66]/80"
                              : "bg-white border-stone-200 text-stone-950 focus:border-[#FF7F66]"
                          }`}
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        {/* City info */}
                        <div className="space-y-1.5">
                          <label className="block text-xs font-semibold uppercase tracking-wider text-rose-500/90 dark:text-[#FF947A]">City</label>
                          <input
                            type="text"
                            required
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            placeholder="e.g. San Francisco"
                            className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition-all duration-300 ${
                              darkMode
                                ? "bg-slate-950/60 border-slate-800 text-white focus:border-[#FF7F66]/80"
                                : "bg-white border-stone-200 text-stone-950 focus:border-[#FF7F66]"
                            }`}
                          />
                        </div>

                        {/* Occupation/Student info */}
                        <div className="space-y-1.5">
                          <label className="block text-xs font-semibold uppercase tracking-wider text-rose-500/90 dark:text-[#FF947A]">Occupation / Student</label>
                          <input
                            type="text"
                            required
                            value={occupation}
                            onChange={(e) => setOccupation(e.target.value)}
                            placeholder="e.g. Software Engineer / Student"
                            className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition-all duration-300 ${
                              darkMode
                                ? "bg-slate-950/60 border-slate-800 text-white focus:border-[#FF7F66]/80"
                                : "bg-white border-stone-200 text-stone-950 focus:border-[#FF7F66]"
                            }`}
                          />
                        </div>
                      </div>

                      {/* Contribution selection */}
                      <div className="space-y-3 pt-2">
                        <label className="block text-xs font-semibold uppercase tracking-wider text-rose-500/90 dark:text-[#FF947A]">
                          How would you like to contribute?
                        </label>
                        <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
                          {(["Volunteer", "Attend Events", "Donate", "Spread Awareness", "Skill Mentorship"] as const).map((option) => {
                            const isSelected = contribution === option;
                            return (
                              <button
                                key={option}
                                type="button"
                                onClick={() => setContribution(option)}
                                className={`w-full flex items-center gap-3 p-3 rounded-xl border text-left transition-all cursor-pointer ${
                                  isSelected
                                    ? darkMode
                                      ? "border-[#FF7F66] bg-[#FF7F66]/10 text-white shadow-md shadow-[#FF7F66]/5"
                                      : "border-[#FF7F66] bg-rose-50 text-stone-950"
                                    : darkMode
                                    ? "border-slate-800 bg-slate-950/30 text-slate-350 hover:border-slate-700"
                                    : "border-stone-200 bg-white text-stone-700 hover:border-stone-300"
                                }`}
                              >
                                <div className={`w-4.5 h-4.5 rounded transition-all flex items-center justify-center border ${
                                  isSelected
                                    ? "bg-[#FF7F66] border-[#FF7F66] text-white"
                                    : darkMode
                                    ? "border-slate-700 bg-transparent"
                                    : "border-stone-300 bg-white"
                                }`}>
                                  {isSelected && (
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                  )}
                                </div>
                                <span className="text-xs font-medium">{option}</span>
                              </button>
                            );
                          })}
                        </div>
                        <span className="text-[10px] text-stone-400 dark:text-slate-500 italic block mt-1">
                          [Please select exactly one way you would like to contribute]
                        </span>
                      </div>

                      {/* Join Community Button */}
                      <button
                        id="submit-pledge-action"
                        type="submit"
                        className="w-full py-3.5 mt-2 bg-gradient-to-r from-rose-500 to-[#FF7F66] text-white font-semibold rounded-xl shadow-lg shadow-[#FF7F66]/20 flex items-center justify-center gap-2 hover:opacity-95 transition-opacity cursor-pointer group text-sm"
                      >
                        Join Community <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </form>
                  </div>
                ) : (
                  // Step 2: Digital Certificate View
                  <div className="space-y-8">
                    <motion.div
                      initial={{ scale: 0.95, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="text-center space-y-2"
                    >
                      <div className="inline-flex p-3 rounded-full bg-emerald-500/10 text-emerald-500">
                        <CheckCircle2 className="w-8 h-8" />
                      </div>
                      <h3 className="text-2xl font-serif font-bold">Thank You For Your Voice, {userName}!</h3>
                      <p className={`text-sm ${darkMode ? "text-slate-400" : "text-stone-500"}`}>
                        Your pledge has been authenticated in real-time. Below is your official digital She Can certificate of solidarity.
                      </p>
                    </motion.div>

                    {/* Newly Requested Welcome Team Banner featuring the uploaded reference style & moving logo */}
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.15 }}
                      className={`relative overflow-hidden rounded-2xl border p-5 flex flex-col sm:flex-row items-center gap-5 ${
                        darkMode ? "bg-slate-950/40 border-slate-800" : "bg-white border-stone-200"
                      }`}
                    >
                      {/* Left: The generated "Thanks for Joining our Team" image matching the provided reference */}
                      <div id="join-team-reference-image" className="w-40 sm:w-44 aspect-[3/4] flex-shrink-0 rounded-xl overflow-hidden shadow-md border border-stone-100 dark:border-slate-800 relative group">
                        <img 
                          src="/src/assets/images/thanks_for_joining_1781871138943.jpg" 
                          alt="Thanks for joining our team!" 
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                        />
                      </div>
                      
                      {/* Right: Message & interactive floating/moving logo graphics */}
                      <div className="flex-1 text-left space-y-3.5 relative w-full">
                        <div className="space-y-1">
                          <span className="text-[10px] font-mono tracking-widest text-[#FF7F66] dark:text-[#FF947A] font-bold uppercase block">
                            Welcome to the Sisterhood
                          </span>
                          <h4 className="text-lg font-serif font-bold leading-tight">
                            We are stronger, together!
                          </h4>
                          <p className={`text-xs leading-relaxed ${darkMode ? "text-slate-400" : "text-stone-600"}`}>
                            Your custom contribution profile has been saved. We are thrilled to welcome you as a vital pillar of the community.
                          </p>
                        </div>

                        {/* Static Photo representing active community services */}
                        <div className="relative rounded-xl overflow-hidden border border-stone-200/80 dark:border-slate-800 bg-slate-950 shadow-md h-28">
                          <img
                            src={handsImage}
                            alt="Volunteers rendering active community service to the elderly and those in need"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                          {/* Dark overlay for consistent style */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
                          <div className="absolute bottom-2 left-3 right-3 text-white text-left font-sans select-none">
                            <h5 className="text-[10px] font-bold uppercase tracking-wider text-[#FF947A]">
                              Our Active Volunteers
                            </h5>
                            <p className="text-[9px] text-stone-200 leading-snug line-clamp-1">
                              Diverse hands coming together to build a grander future.
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.div>

                    {/* Certificate Canvas Mock Frame */}
                    <div
                      className={`p-1 rounded-2xl relative shadow-xl overflow-hidden ${
                        darkMode ? "bg-gradient-to-br from-[#FF7F66] via-amber-500 to-[#2DD4BF]" : "bg-gradient-to-br from-rose-400 via-[#FF7F66] to-amber-300"
                      }`}
                    >
                      <div className={`p-8 md:p-12 rounded-xl text-center space-y-6 flex flex-col justify-between aspect-[4/3] bg-radial ${
                        darkMode ? "bg-slate-950 text-white" : "bg-white text-stone-900"
                      }`}>
                        {/* Frame border accent */}
                        <div className="absolute inset-4 border border-dashed border-stone-300 dark:border-slate-800 pointer-events-none rounded-lg" />

                        <div className="space-y-2 relative z-10">
                          <span className="text-[10px] font-mono tracking-[0.25em] text-[#FF7F66] uppercase font-bold block">
                            Official Digital Recognition
                          </span>
                          <h4 className="font-serif font-bold text-lg md:text-2xl tracking-widest text-center mt-1 uppercase">
                            She Can Foundation
                          </h4>
                          <span className="h-[2px] w-12 bg-rose-500/30 mx-auto block my-2" />
                        </div>

                        <div className="space-y-4 relative z-10 my-4">
                          <p className="font-serif italic text-sm md:text-base opacity-75">This is to certify that</p>
                          <h5 className="font-serif text-2xl md:text-3.5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#FF7F66] to-rose-500 inline-block">
                            {userName}
                          </h5>
                          <p className={`max-w-md mx-auto text-xs md:text-sm leading-relaxed ${darkMode ? "text-slate-300" : "text-stone-600"}`}>
                            is officially recognized as an empowering leader of the <strong className="font-semibold text-rose-500">She Can Sisterhood</strong>, 
                            making an extraordinary impact by pledging active support as a{" "}
                            <span className="font-mono text-emerald-500 font-bold px-1.5 py-1 rounded bg-[#FF7F66]/10">
                              {contribution}
                            </span>{" "}
                            partner.
                          </p>
                        </div>

                        <div className="flex justify-between items-end pt-4 border-t border-stone-100 dark:border-slate-900 relative z-10">
                          <div className="text-left">
                            <span className="text-[8px] uppercase tracking-wider block opacity-50">Date Verified</span>
                            <span className="text-xs font-mono font-medium">{new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                          </div>
                          <Award className="w-8 h-8 text-rose-500" />
                          <div className="text-right">
                            <span className="text-[8px] uppercase tracking-wider block opacity-50">Verification Code</span>
                            <span className="text-xs font-mono font-medium">SCF-{Math.floor(100000 + Math.random() * 900000)}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 pt-2">
                      <button
                        id="save-image-simulation"
                        onClick={triggerSparkles}
                        className={`flex-1 py-3.5 border rounded-xl flex items-center justify-center gap-2 cursor-pointer font-semibold transition-all ${
                          darkMode
                            ? "border-slate-800 hover:bg-slate-800 text-white"
                            : "border-stone-200 hover:bg-stone-50 text-stone-700"
                        }`}
                      >
                        <CloudDownload className="w-4 h-4 text-emerald-500" /> Share Digital Badge
                      </button>

                      <button
                        id="pledge-restart"
                        onClick={handleReset}
                        className="flex-1 py-3.5 bg-[#FF7F66] text-white rounded-xl shadow-lg shadow-[#FF7F66]/10 font-semibold hover:opacity-95 transition-opacity cursor-pointer"
                      >
                        Create a New Pledge Card
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
