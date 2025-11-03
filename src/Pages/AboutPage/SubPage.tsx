import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { GraduationCap, Code2, Video, ArrowRightCircle } from "lucide-react";
import { useEffect, useState } from "react";

export function SubPage() {
  const [actionWord, setActionWord] = useState("Let's Collaborate");

  // Loop through dynamic button texts
  useEffect(() => {
    const words = [
      "Let's Collaborate 🤝",
      "Join My Mission 🚀",
      "Start Learning Today 🎯",
      "Build Something Great 💡",
    ];
    let i = 0;
    const interval = setInterval(() => {
      setActionWord(words[i % words.length]);
      i++;
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#1e3a8a] text-white py-24 px-6 overflow-hidden">
      {/* Animated Background Lights */}
      <motion.div
        className="absolute top-10 left-10 w-[300px] h-[300px] bg-indigo-500/20 blur-[120px] rounded-full"
        animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-blue-600/20 blur-[120px] rounded-full"
        animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Header Section */}
      <div className="relative z-10 text-center mb-16">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-5xl font-bold mb-5 tracking-tight"
        >
          <span className="bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-400 bg-clip-text text-transparent">
            My Journey in English & Development
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 1 }}
          className="text-blue-200 max-w-2xl mx-auto text-lg leading-relaxed"
        >
          Hi, I’m <span className="text-indigo-400 font-semibold">Mikdad Bin Mansur</span> — 
          a passionate English teacher and web developer. My mission is to blend 
          <span className="text-purple-400 font-semibold"> language learning</span> with 
          <span className="text-blue-400 font-semibold"> modern web innovation</span>, creating an environment 
          where education and technology grow together.
        </motion.p>
      </div>

      {/* Feature Cards */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {/* English Feature */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 200, damping: 10 }}
          className="p-8 rounded-3xl border border-indigo-500/30 bg-gradient-to-b from-indigo-900/30 to-slate-900/40 backdrop-blur-md shadow-lg hover:shadow-[0_0_30px_rgba(99,102,241,0.5)]"
        >
          <GraduationCap className="text-indigo-400 size-14 mb-4 mx-auto" />
          <h3 className="text-2xl font-semibold mb-3">Smart English Learning</h3>
          <p className="text-blue-200 text-sm">
            Improve speaking and writing with interactive lessons, real-life
            tasks, and guided pronunciation sessions designed for modern learners.
          </p>
        </motion.div>

        {/* Development Feature */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 200, damping: 10 }}
          className="p-8 rounded-3xl border border-blue-500/30 bg-gradient-to-b from-blue-900/30 to-slate-900/40 backdrop-blur-md shadow-lg hover:shadow-[0_0_30px_rgba(59,130,246,0.5)]"
        >
          <Code2 className="text-blue-400 size-14 mb-4 mx-auto" />
          <h3 className="text-2xl font-semibold mb-3">Creative Web Development</h3>
          <p className="text-blue-200 text-sm">
            I build dynamic, responsive websites and tools that make learning
            more engaging — merging creativity with technology.
          </p>
        </motion.div>

        {/* Video / Learning Resource */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 200, damping: 10 }}
          className="p-8 rounded-3xl border border-purple-500/30 bg-gradient-to-b from-purple-900/30 to-slate-900/40 backdrop-blur-md shadow-lg hover:shadow-[0_0_30px_rgba(168,85,247,0.5)]"
        >
          <Video className="text-purple-400 size-14 mb-4 mx-auto" />
          <h3 className="text-2xl font-semibold mb-3">Learning Through Videos</h3>
          <p className="text-blue-200 text-sm">
            Explore short demo lessons and tutorials that connect English
            fluency with the world of digital creation.
          </p>
        </motion.div>
      </div>

      {/* CTA Section */}
      <div className="text-center mt-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
        >
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-blue-600 hover:to-pink-500 text-white font-semibold py-3 px-8 rounded-full shadow-lg transition-all duration-300 relative overflow-hidden group"
          >
            {/* Shine animation */}
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-out" />
            
            {/* Animated Text */}
            <motion.span
              key={actionWord}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="relative z-10"
            >
              {actionWord}
            </motion.span>
            <ArrowRightCircle className="size-5 relative z-10" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
