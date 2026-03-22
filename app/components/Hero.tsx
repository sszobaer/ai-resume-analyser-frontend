import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
const Hero = () => {
  return (
    <div>
      <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-black text-white">
      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 flex flex-col items-center justify-center text-center pt-32 pb-24">
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 text-sm uppercase text-purple-400 tracking-wider"
        >
          AI-Powered Resume Analysis
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-5xl md:text-6xl font-bold leading-tight"
        >
          Land Your Dream Job with{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">
            AI Insights
          </span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-6 text-gray-300 max-w-2xl text-lg"
        >
          Upload your resume and job description. Get an instant AI-powered score
          and personalized recommendations to improve your chances.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-8 flex flex-col md:flex-row gap-4"
        >
          <Link href="/analysis/user">
            <button className="bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-3 rounded-lg font-semibold hover:scale-105 transition-transform flex items-center gap-2">
              Analyze My Resume <ArrowRight size={20} />
            </button>
          </Link>
          <button className="border border-gray-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors">
            See How It Works
          </button>
        </motion.div>
      </section>
    </div>
    </div>
  )
}

export default Hero
