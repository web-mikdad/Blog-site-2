import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Code2, BookOpen, Sparkles } from "lucide-react";

const About = () => {
  return (
    <section className="relative bg-gradient-to-b from-indigo-950 via-background to-purple-900/10 py-28 overflow-hidden">
      {/* Background Glow Effects */}
      <motion.div
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-indigo-500/20 blur-3xl rounded-full"
        animate={{ scale: [1, 1.1, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
        {/* Animated Name */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-6xl font-extrabold text-white mb-4"
        >
          Hi, I'm{" "}
          <motion.span
            className="bg-gradient-to-r from-indigo-400 via-purple-500 to-pink-500 bg-clip-text text-transparent inline-block"
            animate={{
              textShadow: [
                "0 0 15px #818cf8",
                "0 0 30px #a78bfa",
                "0 0 15px #818cf8",
              ],
              scale: [1, 1.04, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            Mikdad Hasan
          </motion.span>
        </motion.h1>

        {/* Subtitle */}
        <motion.h3
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="text-lg md:text-2xl text-blue-200 font-semibold mb-6"
        >
          English Teacher • Programmer • Lifelong Learner • From Trishal, Mymensingh
        </motion.h3>

        {/* Short Description */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-muted-foreground text-lg leading-relaxed max-w-3xl mx-auto"
        >
          I’m passionate about blending <span className="text-indigo-400 font-semibold">education</span> and <span className="text-purple-400 font-semibold">technology</span> — 
          helping people communicate better while exploring the creativity of coding.  
          I believe that learning should feel modern, practical, and deeply inspiring.  
          My mission is to empower students and thinkers to express ideas with clarity, logic, and confidence.
        </motion.p>

        {/* Feature Cards Section */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          {/* Teaching */}
          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            transition={{ type: "spring", stiffness: 200, damping: 12 }}
            className="bg-indigo-900/20 border border-indigo-500/20 rounded-2xl p-6 backdrop-blur-sm shadow-lg hover:shadow-[0_0_25px_rgba(99,102,241,0.4)]"
          >
            <BookOpen className="mx-auto text-indigo-400 mb-3" size={40} />
            <h4 className="text-xl font-semibold text-white mb-2">Creative Teaching</h4>
            <p className="text-sm text-blue-200">
              I make English learning engaging and practical through conversation, storytelling, and digital tools.
            </p>
          </motion.div>

          {/* Coding */}
          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            transition={{ type: "spring", stiffness: 200, damping: 12 }}
            className="bg-purple-900/20 border border-purple-500/20 rounded-2xl p-6 backdrop-blur-sm shadow-lg hover:shadow-[0_0_25px_rgba(167,139,250,0.4)]"
          >
            <Code2 className="mx-auto text-purple-400 mb-3" size={40} />
            <h4 className="text-xl font-semibold text-white mb-2">Programming</h4>
            <p className="text-sm text-blue-200">
              Exploring front-end and modern web technologies to create impactful, interactive experiences.
            </p>
          </motion.div>

          {/* Personality */}
          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            transition={{ type: "spring", stiffness: 200, damping: 12 }}
            className="bg-pink-900/20 border border-pink-500/20 rounded-2xl p-6 backdrop-blur-sm shadow-lg hover:shadow-[0_0_25px_rgba(236,72,153,0.4)]"
          >
            <Sparkles className="mx-auto text-pink-400 mb-3" size={40} />
            <h4 className="text-xl font-semibold text-white mb-2">Growth Mindset</h4>
            <p className="text-sm text-blue-200">
              Always curious, always improving — blending creativity, logic, and empathy in every step of life.
            </p>
          </motion.div>
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="mt-14"
        >
          <Link
            to="/subpage"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-pink-500 text-white font-semibold py-3 px-8 rounded-full shadow-lg hover:shadow-[0_0_25px_rgba(99,102,241,0.7)] transition-all duration-300"
          >
            Discover My Work <ArrowRight className="size-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
