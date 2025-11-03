import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Github,
  Send,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import { Link } from "react-router-dom";

const quickLinks = [
  { name: "Home", to: "/" },
  { name: "About", to: "/about" },
  { name: "Courses", to: "/courses" },
  { name: "Blog", to: "/blog" },
  { name: "Contact", to: "/contact" },
];

const socialLinks = [
  { icon: <Facebook className="h-5 w-5" />, to: "https://facebook.com" },
  { icon: <Twitter className="h-5 w-5" />, to: "https://twitter.com" },
  { icon: <Instagram className="h-5 w-5" />, to: "https://instagram.com" },
  { icon: <Linkedin className="h-5 w-5" />, to: "https://linkedin.com" },
  { icon: <Github className="h-5 w-5" />, to: "https://github.com" },
];

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-indigo-950 via-slate-900 to-indigo-900 text-gray-300 pt-20 pb-10">
      {/* Animated Wave Shape */}
      <motion.div
        className="absolute top-0 left-0 w-full h-40 bg-gradient-to-r from-indigo-600/40 to-purple-600/40 blur-3xl"
        animate={{ opacity: [0.3, 0.7, 0.3], y: [0, -20, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-16">
        {/* About / Brand */}
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-3xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
          >
            Mikdad Bin Mansur
          </motion.h2>
          <p className="mt-4 text-gray-400 leading-relaxed">
            English Teacher & Web Developer passionate about empowering students
            with knowledge and helping them grow in the modern digital world.
          </p>

          {/* Contact Info */}
          <div className="mt-6 space-y-3 text-sm">
            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-indigo-400" /> mikdad@gmail.com
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-indigo-400" /> +880 1326 559404
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-indigo-400" /> Baroygong, Trishal, Mymensingh
            </p>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2">
            {quickLinks.map((link, i) => (
              <motion.li
                key={link.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Link
                  to={link.to}
                  className="hover:text-indigo-400 transition duration-200"
                >
                  {link.name}
                </Link>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">
            Stay Updated
          </h3>
          <p className="text-gray-400 mb-4">
            Subscribe to get my latest updates, tips, and learning materials.
          </p>
          <form
            action="https://formsubmit.co/mikdad@gmail.com"
            method="POST"
            className="flex flex-col sm:flex-row gap-3"
          >
            <Input
              type="email"
              name="email"
              placeholder="Enter your email"
              className="bg-white/10 border-white/20 text-gray-100 placeholder-gray-400"
              required
            />
            <Button
              type="submit"
              className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white hover:scale-105 transition flex items-center gap-1"
            >
              <Send className="w-4 h-4" /> Subscribe
            </Button>
          </form>
        </div>
      </div>

      {/* Divider */}
      <div className="mt-16 border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-6 px-6">
        <p className="text-sm text-gray-400">
          © {new Date().getFullYear()} Mikdad Bin Mansur. All Rights Reserved.
        </p>

        {/* Social Icons */}
        <div className="flex items-center gap-4">
          {socialLinks.map((social, i) => (
            <motion.a
              key={i}
              href={social.to}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.2, rotate: 5 }}
              className="p-2 bg-white/5 rounded-full hover:bg-indigo-600/30 transition"
            >
              {social.icon}
            </motion.a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
