import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code, Globe, Users } from 'lucide-react';
import { skills } from '../../data/portfolioData';

// NOTE: The 'skills' data structure is assumed to be:
// type Skill = { name: string; level: number; };
// type SkillsData = { frontend: Skill[], programming: Skill[], softSkills: Skill[] };

const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Skills', icon: Code },
    { id: 'frontend', label: 'Frontend Development', icon: Globe },
    { id: 'programming', label: 'Programming & Data', icon: Code },
    { id: 'softSkills', label: 'Soft Skills', icon: Users },
  ];

  const getSkillsToShow = () => {
    if (activeCategory === 'all') {
      return [
        ...(skills.frontend || []),
        ...(skills.programming || []),
        ...(skills.softSkills || []),
      ];
    }
    return skills[activeCategory as keyof typeof skills] || [];
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const skillVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  // Helper function for stars (1-5 based on % level)
  const getStarCount = (level: number) => {
    if (level >= 90) return 5;
    if (level >= 75) return 4;
    if (level >= 60) return 3;
    if (level >= 40) return 2;
    return 1;
  };

  return (
    <section id="skills" className="py-20 bg-white dark:bg-gray-800">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Technical Skills
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            A comprehensive overview of my skills in frontend development, programming, and problem-solving
          </p>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <motion.button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-full font-medium transition-all ${
                  activeCategory === category.id
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon size={18} />
                <span>{category.label}</span>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          className="max-w-6xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          key={activeCategory}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {getSkillsToShow().map((skill, index) => (
              <motion.div
                key={`${skill.name}-${activeCategory}`}
                className="bg-gray-50 dark:bg-gray-700 rounded-2xl p-6 hover:shadow-lg transition-shadow"
                variants={skillVariants}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ y: -5 }}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
                    {skill.name}
                  </h3>
                  <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                    {skill.level}%
                  </span>
                </div>

                {/* ⭐ Star Rating Alternative */}
                <div className="flex space-x-1 mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span
                      key={i}
                      className={`text-xl ${
                        i < getStarCount(skill.level)
                          ? 'text-yellow-400'
                          : 'text-gray-300 dark:text-gray-500'
                      }`}
                    >
                      ★
                    </span>
                  ))}
                </div>

                {/* Proficiency Level Badge */}
                <div>
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                      skill.level >= 90
                        ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300'
                        : skill.level >= 75
                        ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300'
                        : skill.level >= 60
                        ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300'
                        : 'bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-300'
                    }`}
                  >
                    {skill.level >= 90
                      ? 'Expert'
                      : skill.level >= 75
                      ? 'Advanced'
                      : skill.level >= 60
                      ? 'Intermediate'
                      : 'Beginner'}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
