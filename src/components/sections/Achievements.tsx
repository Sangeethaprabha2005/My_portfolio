import React from "react";
import { motion } from "framer-motion";
import { Award, Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import { achievements, Achievement } from "../../data/portfolioData";

const Achievements: React.FC = () => {
  const [currentIndex, setCurrentIndex] = React.useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % achievements.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + achievements.length) % achievements.length);
  };

  React.useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="achievements" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Achievements
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Key certifications and milestones from my journey as a Computer Science
            student and data enthusiast.
          </p>
        </motion.div>

        {/* Featured Achievement Carousel */}
        <motion.div
          className="max-w-4xl mx-auto mb-16"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {achievements.map((a: Achievement) => (
                <div key={a.id} className="w-full flex-shrink-0">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
                    <div className="relative">
                      <img
                        src={a.image}
                        alt={a.title}
                        className="w-full h-64 lg:h-80 object-cover rounded-lg"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-lg" />
                      <div className="absolute bottom-4 left-4 right-4 flex items-center space-x-2 text-white">
                        <Calendar size={16} />
                        <span className="text-sm font-medium">{a.date}</span>
                      </div>
                    </div>

                    <div className="flex flex-col justify-center">
                      <div className="flex items-center space-x-3 mb-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                          <Award className="text-white" size={24} />
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
                            {a.title}
                          </h3>
                          <p className="text-blue-600 dark:text-blue-400 font-medium">
                            {a.organization}
                          </p>
                        </div>
                      </div>

                      <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                        {a.description}
                      </p>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2 text-gray-500 dark:text-gray-400">
                          <Calendar size={16} />
                          <span className="text-sm">{a.date}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Controls */}
            <div className="absolute inset-y-0 left-0 flex items-center">
              <motion.button
                onClick={prevSlide}
                className="ml-4 p-2 bg-white/80 dark:bg-gray-800/80 rounded-full text-gray-700 dark:text-gray-300 hover:bg-white dark:hover:bg-gray-700 shadow-lg"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <ChevronLeft size={20} />
              </motion.button>
            </div>
            <div className="absolute inset-y-0 right-0 flex items-center">
              <motion.button
                onClick={nextSlide}
                className="mr-4 p-2 bg-white/80 dark:bg-gray-800/80 rounded-full text-gray-700 dark:text-gray-300 hover:bg-white dark:hover:bg-gray-700 shadow-lg"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <ChevronRight size={20} />
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Grid */}
        <motion.div
          className="max-w-6xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((a: Achievement, i) => (
              <motion.div
                key={a.id}
                className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all cursor-pointer group"
                variants={itemVariants}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                onClick={() => setCurrentIndex(i)}
              >
                <div className="relative mb-4">
                  <img
                    src={a.image}
                    alt={a.title}
                    className="w-full h-32 object-cover rounded-lg group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-lg group-hover:from-black/50" />
                </div>
                <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-2 line-clamp-2">
                  {a.title}
                </h3>
                <p className="text-blue-600 dark:text-blue-400 font-medium text-sm mb-2">
                  {a.organization}
                </p>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-3 line-clamp-2">
                  {a.description}
                </p>
                <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                  <div className="flex items-center space-x-1">
                    <Calendar size={12} />
                    <span>{a.date}</span>
                  </div>
                  <Award size={12} />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-center mb-8">
  Achievement Highlights
</h3>

<div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
  {/* Internships */}
  <div>
    <div className="text-4xl font-bold mb-2">2+</div>
    <div className="text-sm opacity-90">Internships Completed</div>
  </div>

  {/* Projects */}
  <div>
    <div className="text-4xl font-bold mb-2">3+</div>
    <div className="text-sm opacity-90">Projects</div>
  </div>

  {/* Workshops */}
  <div>
    <div className="text-4xl font-bold mb-2">Several</div>
    <div className="text-sm opacity-90">Workshops & Events</div>
  </div>
</div>

        </motion.div>
      </div>
    </section>
  );
};

export default Achievements;