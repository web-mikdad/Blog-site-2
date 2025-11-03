import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const blogs = [
  {
    id: 1,
    title: "Empowering Students Through Modern Education",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80",
    desc: "Education today blends creativity, technology, and critical thinking — empowering learners to face the challenges of tomorrow with confidence.",
  },
  {
    id: 2,
    title: "The Art of Learning English with Confidence",
    image:"/public/about-us.png",
    desc: "Mastering English opens global doors. It’s not just about grammar — it’s about communication, connection, and cultural fluency.",
  },
  {
    id: 3,
    title: "Integrating Technology into Daily Learning",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80",
    desc: "Digital tools and smart learning environments are reshaping classrooms, making education more interactive and accessible than ever.",
  },
  {
    id: 4,
    title: "Developing Confidence in Public Speaking",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80",
    desc: "Public speaking isn’t a talent — it’s a trainable skill. Learn how to communicate clearly, engage your audience, and speak with purpose.",
  },
  {
    id: 5,
    title: "Why Emotional Intelligence Matters in Learning",
    image:
      "https://images.unsplash.com/photo-1580894908361-967195033215?auto=format&fit=crop&w=1200&q=80",
    desc: "Understanding emotions helps learners collaborate better, manage stress, and achieve both academic and personal success.",
  },
  {
    id: 6,
    title: "The Future of Online Education",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80",
    desc: "Online learning has redefined education — blending flexibility, innovation, and accessibility for students across the world.",
  },
];

const BlogPage = () => {
  return (
    <section className="relative py-24 bg-gradient-to-b from-indigo-950 via-indigo-900/90 to-slate-900 overflow-hidden">
      {/* Glowing background animation */}
      <motion.div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-indigo-500/20 blur-3xl rounded-full"
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        {/* Header Section */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl font-extrabold bg-gradient-to-r from-indigo-400 via-purple-500 to-pink-500 bg-clip-text text-transparent"
        >
          Explore Inspiring Blogs
        </motion.h2>

        <p className="mt-4 text-gray-300 text-lg max-w-2xl mx-auto">
          Discover insights, ideas, and stories about education, technology, and
          personal growth — crafted to empower your journey.
        </p>

        {/* Blog Grid */}
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {blogs.map((blog, index) => (
            <motion.div
              key={blog.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.7 }}
            >
              <Card className="overflow-hidden bg-white/10 backdrop-blur-md border border-white/10 rounded-3xl shadow-lg hover:shadow-[0_0_30px_rgba(99,102,241,0.3)] transition-all duration-500">
                {/* Blog Image */}
                <CardHeader className="p-0 overflow-hidden">
                  <motion.img
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.5 }}
                    src={blog.image}
                    alt={blog.title}
                    loading="lazy"
                    className="w-full h-64 object-cover rounded-t-3xl brightness-95 hover:brightness-105"
                  />
                </CardHeader>

                {/* Blog Content */}
                <CardContent className="p-6 text-left">
                  <Badge className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white mb-3 px-3 py-1 rounded-full text-xs tracking-wide">
                    Education & Growth
                  </Badge>
                  <h3 className="text-xl font-semibold text-white mb-2 hover:text-indigo-300 transition">
                    {blog.title}
                  </h3>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {blog.desc}
                  </p>
                  <Link to="/bsubpage">
                    <Button className="mt-6 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-pink-500 text-white rounded-full shadow-md">
                      Read More <ChevronRight className="ml-1 size-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogPage;
