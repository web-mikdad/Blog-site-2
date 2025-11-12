import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, CirclePlay, X, CheckCircle2, Mail } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { useState } from "react";

const Hero = () => {
  const [showDemo, setShowDemo] = useState(false);
  const [showClassInfo, setShowClassInfo] = useState(false);
  const [showEnrollInfo, setShowEnrollInfo] = useState(false);

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-indigo-950 via-background to-muted/30 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-14 px-4 sm:px-6 lg:px-12 py-20 z-10 relative text-center lg:text-left">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <Badge
            variant="secondary"
            className="rounded-full py-1 border border-border/50 backdrop-blur-sm bg-white/10 hover:bg-white/20 transition text-sm sm:text-base"
            asChild
          >
            <Link to="#">
              New Learning Era <ArrowUpRight className="ml-1 size-4 inline" />
            </Link>
          </Badge>

          {/* Heading */}
          <h1 className="mt-6 text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-bold leading-tight tracking-tight text-white">
            Empowering English Learning with <br className="hidden sm:block" />
            <motion.span
              className="text-primary inline-block mt-2"
              animate={{
                textShadow: [
                  "0 0 10px #6366f1",
                  "0 0 25px #818cf8",
                  "0 0 10px #6366f1",
                ],
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              Mikdad Bin Mansur
            </motion.span>
          </h1>

          <p className="mt-6 max-w-[55ch] mx-auto lg:mx-0 text-muted-foreground text-base sm:text-lg leading-relaxed">
            Join my interactive English learning journey — modern, practical, and creative. 
            Speak fluently, think clearly, and express yourself with confidence.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row justify-center lg:justify-start items-center gap-4">
            <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}>
              <Button
                size="lg"
                onClick={() => setShowClassInfo(true)}
                className="rounded-full text-base bg-gradient-to-r from-indigo-500 to-purple-600 hover:shadow-[0_0_25px_rgba(99,102,241,0.8)] transition-all duration-300 font-semibold w-full sm:w-auto"
              >
                Join My Class <ArrowUpRight className="ml-2 size-5" />
              </Button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant="outline"
                size="lg"
                onClick={() => setShowDemo(true)}
                className="rounded-full text-base border-primary/50 text-primary hover:bg-primary hover:text-white transition-all duration-300 w-full sm:w-auto"
              >
                <CirclePlay className="mr-2 size-5" /> Watch a Demo
              </Button>
            </motion.div>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
          className="flex justify-center items-center relative mt-10 lg:mt-0"
        >
          <motion.div
            className="relative w-[260px] sm:w-[320px] md:w-[400px] lg:w-[480px] aspect-square rounded-full overflow-hidden ring-4 ring-primary/20 shadow-2xl"
            whileHover={{ scale: 1.02, rotate: 1 }}
            transition={{ type: "spring", stiffness: 180, damping: 10 }}
          >
            <motion.img
              src="/mikdadfahmid.jpg"
              alt="Mikdad Bin Mansur"
              className="w-full h-full object-cover rounded-full"
              whileHover={{
                filter: "drop-shadow(0px 0px 40px rgba(99,102,241,0.8))",
              }}
            />
          </motion.div>

          <motion.div
            className="absolute inset-0 bg-gradient-to-tr from-indigo-500/20 to-purple-500/10 blur-3xl rounded-full -z-10"
            animate={{ opacity: [0.6, 1, 0.6], scale: [1, 1.1, 1] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </div>

      {/* === Watch Demo Modal === */}
      <AnimatePresence>
        {showDemo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-[100]"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative w-[95%] max-w-3xl rounded-xl overflow-hidden bg-black"
            >
              <iframe
                width="100%"
                height="auto"
                className="w-full aspect-video rounded-xl"
                src="https://www.youtube.com/embed/DhKW7zBz58A"
                title="Short English Speaking Demo - Mikdad Bin Mansur"
                allow="autoplay; encrypted-media"
              ></iframe>

              <button
                onClick={() => setShowDemo(false)}
                className="absolute top-2 right-2 bg-white/20 hover:bg-white/40 text-white p-2 rounded-full"
              >
                <X className="size-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* === Class Info Modal === */}
      <AnimatePresence>
        {showClassInfo && (
          <motion.div
            className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-[100] p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 sm:p-8 max-w-lg w-full text-white shadow-2xl relative"
            >
              <h2 className="text-2xl font-bold mb-4 text-primary text-center">
                Join My English Class
              </h2>
              <p className="text-base mb-6 text-center">
                Improve your English skills with engaging live sessions and practical exercises.
              </p>

              <ul className="space-y-2 mb-6 text-left">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="text-green-400" /> Live sessions 3 times per week
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="text-green-400" /> Focus on Speaking, Grammar & Vocabulary
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="text-green-400" /> Personalized feedback & practice tips
                </li>
              </ul>

              <div className="flex flex-col sm:flex-row justify-center gap-3">
                <Button
                  variant="outline"
                  onClick={() => setShowClassInfo(false)}
                  className="rounded-full text-sm border-white/30 hover:bg-white/20"
                >
                  Close
                </Button>

                <Button
                  onClick={() => {
                    setShowClassInfo(false);
                    setShowEnrollInfo(true);
                  }}
                  className="rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 font-semibold"
                >
                  Enroll Now <Mail className="ml-2 size-4" />
                </Button>
              </div>

              <button
                onClick={() => setShowClassInfo(false)}
                className="absolute top-2 right-2 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full"
              >
                <X className="size-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* === Enroll Info Modal === */}
      <AnimatePresence>
        {showEnrollInfo && (
          <motion.div
            className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-[100] p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 sm:p-8 max-w-md w-full text-white shadow-2xl relative"
            >
              <h2 className="text-2xl font-bold mb-4 text-primary text-center">
                How to Enroll
              </h2>
              <p className="mb-4 text-center">
                To join my English course, simply reach out and I’ll guide you through registration.
              </p>
              <p className="mb-2 text-center">📧 <b>Email:</b> mikdad.class@gmail.com</p>
              <p className="mb-6 text-center">💬 <b>WhatsApp:</b> +880 1XXX-XXXXXX</p>

              <Link to="/join">
                <Button className="w-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 font-semibold">
                  Go to Enrollment Page
                </Button>
              </Link>

              <button
                onClick={() => setShowEnrollInfo(false)}
                className="absolute top-2 right-2 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full"
              >
                <X className="size-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Hero;
