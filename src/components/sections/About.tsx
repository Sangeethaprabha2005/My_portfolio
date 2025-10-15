import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';
import { education } from '../../data/portfolioData';

const About: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            About Me
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            A glimpse into my journey as a Computer Science student and budding data analyst,
            highlighting the experiences and passions that drive me.
          </p>
        </motion.div>

        <motion.div
          className="max-w-6xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Personal Info */}
            <motion.div variants={itemVariants} className="space-y-8">
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">
                  Personal Information
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <MapPin className="text-blue-600 dark:text-blue-400" size={20} />
                    <span className="text-gray-700 dark:text-gray-300">Thoothukudi</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Calendar className="text-blue-600 dark:text-blue-400" size={20} />
                    <span className="text-gray-700 dark:text-gray-300">Final Year Student – Class of 2026</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <GraduationCap className="text-blue-600 dark:text-blue-400" size={20} />
                    <span className="text-gray-700 dark:text-gray-300">
                      B.E. Computer Science Engineering, Grace College of Engineering (Anna University)
                    </span>
                  </div>
                </div>

                <div className="mt-8">
                  <h4 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">
                    Career Goals
                  </h4>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    To build a career in Data Analytics and AI/ML, leveraging Python, SQL, and 
                    data visualization to solve business problems and create impactful, 
                    data-driven solutions. I aspire to combine strong technical skills with 
                    creative problem-solving to help organizations make smarter decisions.
                  </p>
                </div>

                <div className="mt-8">
                  <h4 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">
                    Interests & Hobbies
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'Data Analysis',
                      'Python',
                      'web development',
                      'front end',
                    ].map((interest) => (
                      <span
                        key={interest}
                        className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-sm font-medium"
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Education Timeline */}
            <motion.div variants={itemVariants} className="space-y-8">
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">
                  Educational Journey
                </h3>

                <div className="relative">
                  <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-600 to-purple-600"></div>

                  {education.map((edu, index) => (
                    <motion.div
                      key={edu.id}
                      className="relative flex items-start space-x-4 pb-12 last:pb-0"
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.2 }}
                      viewport={{ once: true }}
                    >
                      <div className="relative z-10 w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                        <GraduationCap className="text-white" size={20} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-6">
                          <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                            {edu.degree}
                          </h4>
                          <p className="text-blue-600 dark:text-blue-400 font-medium mb-1">
                            {edu.institution}
                          </p>
                          <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                            {edu.duration}
                          </p>
                          {/* Description removed */}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Quick Stats */}
              <motion.div
                variants={itemVariants}
                className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white"
              >
                <h3 className="text-2xl font-bold mb-6">Quick Stats</h3>
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold mb-2">3+</div>
                    <div className="text-sm opacity-90">Projects Completed</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold mb-2">3</div>
                    <div className="text-sm opacity-90">Internships</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold mb-2">10+</div>
                    <div className="text-sm opacity-90">Technologies</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold mb-2">2</div>
                    <div className="text-sm opacity-90">Certifications</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
