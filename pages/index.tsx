import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import { motion } from "framer-motion";



const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {
  return (
    <div
      className={`${geistSans.className} ${geistMono.className} bg-zinc-50 dark:bg-black min-h-screen`}
    >
      {/* Navbar */}
      <header className="flex items-center justify-between px-16 py-6 bg-white dark:bg-black shadow-md">
        <h1 className="text-2xl font-bold text-black dark:text-white">TechNova</h1>
        <nav className="flex gap-8">
          <a href="#features" className="text-black dark:text-white hover:text-blue-500">Features</a>
          <a href="#team" className="text-black dark:text-white hover:text-blue-500">Team</a>
          <a href="#contact" className="text-black dark:text-white hover:text-blue-500">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-32 px-8 bg-gradient-to-r from-blue-500 to-purple-500 text-white">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">Build Your Startup With Ease</h2>
        <p className="text-lg md:text-xl max-w-xl mb-8">
          A modern landing page template built with React and Next.js. Fully responsive, fast, and optimized for your users.
        </p>
        <a
          href="#contact"
          className="bg-white text-blue-600 font-semibold px-8 py-3 rounded-full hover:bg-gray-200 transition"
        >
          Get Started
        </a>
      </section>

      {/* Features Section */}
      <section id="features" className="py-32 px-8 md:px-16 bg-white dark:bg-black">
        <h3 className="text-3xl font-bold text-center mb-16 text-black dark:text-white">Features</h3>


        {/* Feature 1 */}
        <div className="flex flex-col items-center p-6 shadow-md rounded-lg hover:shadow-xl transition">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-col items-center p-6 shadow-md rounded-lg hover:shadow-xl transition"
          >

            <Image src="/feature1.svg" alt="Feature 1" width={64} height={64} />
            <h4 className="font-semibold text-xl my-4 text-black dark:text-white">Responsive Design</h4>
            <p className="text-zinc-600 dark:text-zinc-400">
              Looks perfect on mobile, tablet, and desktop devices.
            </p>
          </motion.div>
        </div>


        {/* Feature 2 */}
        <div className="flex flex-col items-center p-6 shadow-md rounded-lg hover:shadow-xl transition">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-col items-center p-6 shadow-md rounded-lg hover:shadow-xl transition"
          >

            <Image src="/feature2.svg" alt="Feature 1" width={64} height={64} />
            <h4 className="font-semibold text-xl my-4 text-black dark:text-white">Responsive Design</h4>
            <p className="text-zinc-600 dark:text-zinc-400">
              Optimized for speed and smooth user experience.
            </p>
          </motion.div>
        </div>

        {/* Feature 3 */}
        <div className="flex flex-col items-center p-6 shadow-md rounded-lg hover:shadow-xl transition">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-col items-center p-6 shadow-md rounded-lg hover:shadow-xl transition"
          >

            <Image src="/feature1.svg" alt="Feature 1" width={64} height={64} />
            <h4 className="font-semibold text-xl my-4 text-black dark:text-white">Responsive Design</h4>
            <p className="text-zinc-600 dark:text-zinc-400">
              Reusable React components for flexibility and scalability.
            </p>
          </motion.div>
        </div>
      </section>


      {/* Team Section */}
      <section id="team" className="py-32 px-16 bg-zinc-50 dark:bg-gray-900">
        <h3 className="text-3xl font-bold text-center mb-16 text-black dark:text-white">Meet the Team</h3>
        <div className="flex flex-col md:flex-row justify-center gap-12 items-center">
          <div className="text-center">
            <Image src="/team1.jpg" alt="Team Member" width={150} height={150} className="rounded-full" />
            <h4 className="mt-4 font-semibold text-black dark:text-white">Alice Johnson</h4>
            <p className="text-zinc-600 dark:text-zinc-400">Frontend Developer</p>
          </div>
          <div className="text-center">
            <Image src="/team2.jpg" alt="Team Member" width={150} height={150} className="rounded-full" />
            <h4 className="mt-4 font-semibold text-black dark:text-white">Bob Smith</h4>
            <p className="text-zinc-600 dark:text-zinc-400">UI/UX Designer</p>
          </div>
          <div className="text-center">
            <Image src="/team3.jpg" alt="Team Member" width={150} height={150} className="rounded-full" />
            <h4 className="mt-4 font-semibold text-black dark:text-white">Clara Lee</h4>
            <p className="text-zinc-600 dark:text-zinc-400">Fullstack Developer</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-16 bg-white dark:bg-black text-center">
        <h3 className="text-3xl font-bold mb-8 text-black dark:text-white">Get in Touch</h3>
        <p className="mb-8 text-zinc-600 dark:text-zinc-400">Have a project in mind? Send us a message!</p>
        <form className="max-w-md mx-auto flex flex-col gap-4">
          <input
            type="text"
            placeholder="Your Name"
            className="px-4 py-3 border rounded-md border-zinc-300 dark:border-zinc-700 bg-white dark:bg-gray-800 text-black dark:text-white"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="px-4 py-3 border rounded-md border-zinc-300 dark:border-zinc-700 bg-white dark:bg-gray-800 text-black dark:text-white"
          />
          <textarea
            placeholder="Your Message"
            rows={4}
            className="px-4 py-3 border rounded-md border-zinc-300 dark:border-zinc-700 bg-white dark:bg-gray-800 text-black dark:text-white"
          />
          <button className="bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition">
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-zinc-600 dark:text-zinc-400">
        &copy; 2025 TechNova. All rights reserved.
      </footer>
    </div>
  );
}
