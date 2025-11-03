import { MailIcon, MapPinIcon, PhoneIcon } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const contactInfo = [
  {
    id: 1,
    icon: <MailIcon className="w-6 h-6" />,
    title: "Email",
    desc: "Reach out to me anytime for collaboration or inquiries.",
    link: "mailto:mikdad@gmail.com",
    display: "mikdad@gmail.com",
  },
  {
    id: 2,
    icon: <MapPinIcon className="w-6 h-6" />,
    title: "Address",
    desc: "Visit or send mail to my teaching office.",
    link: "https://www.google.com/maps/search/Baroygong,+Trishal,+Mymensingh/",
    display: "Baroygong, Trishal, Mymensingh",
  },
  {
    id: 3,
    icon: <PhoneIcon className="w-6 h-6" />,
    title: "Phone & WhatsApp",
    desc: "Available for calls or messages anytime.",
    link: "https://wa.me/8801326559404",
    display: "+880 1326 559404",
  },
];

const ContactPage = () => (
  <section className="relative py-24 bg-gradient-to-b from-indigo-950 via-indigo-900/90 to-slate-900 overflow-hidden">
    {/* Glowing background animation */}
    <motion.div
      className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-indigo-500/20 blur-3xl rounded-full"
      animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.7, 0.4] }}
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
    />

    <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
      {/* Header Section */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl font-extrabold bg-gradient-to-r from-indigo-400 via-purple-500 to-pink-500 bg-clip-text text-transparent"
      >
        Get In Touch
      </motion.h2>

      <p className="mt-4 text-gray-300 text-lg max-w-2xl mx-auto">
        Feel free to connect for teaching, collaboration, or learning support.  
        You can email, message on WhatsApp, or call directly — no backend needed.
      </p>

      {/* Contact Cards */}
      <div className="mt-20 grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {contactInfo.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.7 }}
            className="bg-white/10 backdrop-blur-md border border-white/10 rounded-3xl p-10 flex flex-col items-center text-center hover:shadow-[0_0_25px_rgba(99,102,241,0.3)] transition-all duration-500"
          >
            <div className="h-14 w-14 flex items-center justify-center bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-full mb-6 shadow-lg">
              {item.icon}
            </div>
            <h3 className="text-2xl font-semibold text-white">{item.title}</h3>
            <p className="mt-3 text-gray-300 text-sm">{item.desc}</p>
            <Link
              to={item.link}
              target="_blank"
              className="mt-5 text-indigo-400 font-medium hover:text-pink-400 transition"
            >
              {item.display}
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Quick Action Buttons */}
      <div className="mt-16 flex flex-wrap justify-center gap-6">
        <Link
          to="https://wa.me/8801326559404"
          target="_blank"
          className="px-8 py-3 rounded-full bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold shadow-md hover:scale-105 transition"
        >
          Message on WhatsApp
        </Link>
        <Link
          to="mailto:mikdad@gmail.com"
          className="px-8 py-3 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold shadow-md hover:scale-105 transition"
        >
          Send Email
        </Link>
        <Link
          to="tel:01326559404"
          className="px-8 py-3 rounded-full bg-gradient-to-r from-pink-500 to-rose-600 text-white font-semibold shadow-md hover:scale-105 transition"
        >
          Call Now
        </Link>
      </div>
    </div>
  </section>
);

export default ContactPage;
