import React from 'react';
import { motion } from 'framer-motion';
import { FEATURE_COLORS } from '../../constants/colors';
import { fadeUp } from '../animations/variants';

export default function FeatureCard({ title, description, icon: Icon, color }) {
  const colorClasses = FEATURE_COLORS[color] || FEATURE_COLORS.indigo;

  return (
    <motion.div 
      variants={fadeUp}
      className={`bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm transition-colors group ${colorClasses.hoverBorder}`}
    >
      <div className={`w-12 h-12 ${colorClasses.bg} rounded-xl flex items-center justify-center mb-4 ${colorClasses.text} ${colorClasses.hoverBg} group-hover:text-white transition-colors`}>
        <Icon className="w-6 h-6" />
      </div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-sm text-zinc-500">{description}</p>
    </motion.div>
  );
}
