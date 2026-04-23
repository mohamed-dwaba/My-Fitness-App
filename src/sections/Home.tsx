import { motion } from 'framer-motion';
import { Flame, Zap, TrendingDown, Target, Utensils, Dumbbell, HeartPulse } from 'lucide-react';
import { userProfile, calculatedData } from '../data';
import type { SectionType } from '../types';

interface HomeProps {
  onNavigate: (section: SectionType) => void;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.04, delayChildren: 0.03 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.18 } },
};

const stats = [
  { label: 'معدل الأيض الأساسي (BMR)', value: calculatedData.bmr.toLocaleString(), unit: 'سعرة', icon: <Flame size={20} />, color: '#F59E0B' },
  { label: 'الاحتياج اليومي (TDEE)', value: calculatedData.tdee.toLocaleString(), unit: 'سعرة', icon: <Zap size={20} />, color: '#CCFF00' },
  { label: 'هدف خسارة الوزن', value: calculatedData.targetCalories.toLocaleString(), unit: 'سعرة', icon: <TrendingDown size={20} />, color: '#00F0FF' },
  { label: 'متوقع للوصول للهدف', value: `~${calculatedData.estimatedWeeks} أسبوع`, unit: '', icon: <Target size={20} />, color: '#A855F7' },
];

const quickActions = [
  { label: 'شاهد وجبات اليوم', icon: <Utensils size={24} />, section: 'meals' as SectionType, color: '#CCFF00', desc: 'خطة الوجبات الأسبوعية' },
  { label: 'جدول تمارين الجيم', icon: <Dumbbell size={24} />, section: 'workouts' as SectionType, color: '#00F0FF', desc: 'Push / Pull / Legs' },
  { label: 'جدول الكارديو', icon: <HeartPulse size={24} />, section: 'cardio' as SectionType, color: '#EC4899', desc: 'HIIT & LISS أسبوعي' },
];

export default function Home({ onNavigate }: HomeProps) {
  return (
    <motion.div
      className="space-y-8 pb-20 md:pb-0 w-full min-w-0"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Hero Card */}
      <motion.div
        className="glass-card gradient-border-top p-6 md:p-8 relative overflow-hidden"
        variants={itemVariants}
      >
        <div className="absolute inset-0 opacity-10">
          <img src="/hero_bg.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10">
          <motion.h1
            className="text-3xl md:text-4xl font-extrabold text-[#FAFAFA] mb-3"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
          >
            مرحباً بك في <span className="text-[#CCFF00]">نبض</span> 💪
          </motion.h1>
          <p className="text-[#D4D4D8] text-base mb-6">
            نظامك الرياضي المتكامل — خطة غذائية، تمارين، وتعلم
          </p>

          {/* User Profile Chips */}
          <div className="flex flex-wrap gap-3 mb-6">
            {[
              { icon: '👤', label: `${userProfile.gender}، ${userProfile.age} سنة` },
              { icon: '📏', label: `${userProfile.height} سم` },
              { icon: '⚖️', label: `${userProfile.weight} كجم` },
              { icon: '🎯', label: `الهدف: ${userProfile.targetWeight} كجم` },
            ].map((chip, i) => (
              <motion.div
                key={i}
                className="flex items-center gap-2 bg-[#27272A]/60 px-4 py-2 rounded-xl text-sm text-[#D4D4D8]"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + i * 0.1 }}
              >
                <span>{chip.icon}</span>
                <span>{chip.label}</span>
              </motion.div>
            ))}
          </div>

          <motion.button
            className="gradient-btn"
            onClick={() => onNavigate('calculator')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            احسب نظامك
          </motion.button>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            className="glass-card p-5 text-center"
            variants={itemVariants}
            
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3"
              style={{ backgroundColor: `${stat.color}15`, color: stat.color }}
            >
              {stat.icon}
            </div>
            <div className="stat-number" style={{ color: stat.color }}>
              {stat.value}
            </div>
            <div className="text-[#D4D4D8] text-xs mt-1">{stat.label}</div>
            {stat.unit && <div className="text-[#D4D4D8] text-xs">{stat.unit}</div>}
          </motion.div>
        ))}
      </div>

      {/* Macro Summary */}
      <motion.div className="glass-card p-6" variants={itemVariants}>
        <h3 className="section-title mb-4">توزيع الماكروز اليومي</h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-[#00F0FF] font-bold text-lg">{calculatedData.protein}g</div>
            <div className="text-[#D4D4D8] text-xs">بروتين ({calculatedData.proteinPercent}%)</div>
            <div className="progress-bar mt-2">
              <div className="progress-bar-fill bg-[#00F0FF]" style={{ width: `${calculatedData.proteinPercent}%` }} />
            </div>
          </div>
          <div className="text-center">
            <div className="text-[#CCFF00] font-bold text-lg">{calculatedData.carbs}g</div>
            <div className="text-[#D4D4D8] text-xs">كارب ({calculatedData.carbsPercent}%)</div>
            <div className="progress-bar mt-2">
              <div className="progress-bar-fill bg-[#CCFF00]" style={{ width: `${calculatedData.carbsPercent}%` }} />
            </div>
          </div>
          <div className="text-center">
            <div className="text-[#A855F7] font-bold text-lg">{calculatedData.fats}g</div>
            <div className="text-[#D4D4D8] text-xs">دهون ({calculatedData.fatsPercent}%)</div>
            <div className="progress-bar mt-2">
              <div className="progress-bar-fill bg-[#A855F7]" style={{ width: `${calculatedData.fatsPercent}%` }} />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {quickActions.map((action, i) => (
          <motion.button
            key={i}
            className="glass-card p-5 text-right w-full group"
            variants={itemVariants}
            onClick={() => onNavigate(action.section)}
            
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center mb-3 transition-transform group-hover:scale-110"
              style={{ backgroundColor: `${action.color}15`, color: action.color }}
            >
              {action.icon}
            </div>
            <h4 className="text-[#FAFAFA] font-semibold mb-1">{action.label}</h4>
            <p className="text-[#D4D4D8] text-sm">{action.desc}</p>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}
