import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { weeklyMealPlan } from '../data';
import { Flame, Beef, Wheat, Droplet } from 'lucide-react';

const days = ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'];

const mealIcons: Record<string, string> = {
  'الفطار': '☀️',
  'الغداء': '🍽️',
  'السناك': '🍎',
  'العشاء': '🌙',
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.04 } },
};

const itemVariants = {
  hidden: { opacity: 0, x: 30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.15 } },
};

export default function MealPlan() {
  const [selectedDay, setSelectedDay] = useState(0);
  const dayPlan = weeklyMealPlan[selectedDay];

  return (
    <motion.div
      className="space-y-6 pb-20 md:pb-0 w-full min-w-0"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.h2 className="section-title" variants={itemVariants}>
        🍽️ خطة الوجبات الأسبوعية
      </motion.h2>

      {/* Day Selector */}
      <motion.div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-hide" variants={itemVariants}>
        {days.map((day, i) => (
          <button
            key={day}
            className={`day-btn ${selectedDay === i ? 'active' : ''}`}
            onClick={() => setSelectedDay(i)}
          >
            <span>{day}</span>
          </button>
        ))}
      </motion.div>

      {/* Cheat Meal Notice for Friday */}
      {selectedDay === 6 && (
        <motion.div
          className="glass-card p-4 border border-[#EC4899]/40 animate-pulse-glow"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-start gap-3">
            <span className="text-2xl shrink-0">🍔</span>
            <div className="min-w-0">
              <h4 className="text-[#EC4899] font-bold text-sm">يوم الجمعة — الوجبة المفتوحة (Cheat Meal)</h4>
              <p className="text-[#D4D4D8] text-xs mt-1">
                استمتع بوجبة تحبها! تناولها في الغداء، اشرب ماء قبلها، وابدأ بالبروتين.
                الهدف: 800-1000 سعرة فقط — لا تحولها ليوم كامل!
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Meal Cards */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedDay}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          exit={{ opacity: 0, x: -30 }}
        >
          {dayPlan.meals.map((meal) => (
            <motion.div
              key={meal.name}
              className="glass-card p-5 relative overflow-hidden w-full"
              variants={itemVariants}
              
            >
              {/* Meal Header */}
              <div className="flex items-start justify-between mb-4 gap-2">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-2xl shrink-0">{mealIcons[meal.name] || '🍽️'}</span>
                  <div className="min-w-0">
                    <h4 className="text-[#FAFAFA] font-semibold text-sm">{meal.name}</h4>
                    <span className="text-[#D4D4D8] text-xs">{meal.time}</span>
                  </div>
                </div>
                <div className="meal-badge bg-[#CCFF00]/10 text-[#CCFF00] shrink-0">
                  <Flame size={12} />
                  {meal.calories}
                </div>
              </div>

              {/* Food Items */}
              <ul className="space-y-2 mb-4">
                {meal.items.map((item, j) => (
                  <li key={j} className="flex items-center gap-2 text-[#D4D4D8] text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#CCFF00] shrink-0" />
                    <span className="break-words">{item.name}</span>
                    {item.quantity && (
                      <span className="text-[#D4D4D8]/60 text-xs mr-auto shrink-0">{item.quantity}</span>
                    )}
                  </li>
                ))}
              </ul>

              {/* Nutrition Badges */}
              <div className="flex gap-2 flex-wrap">
                <span className="meal-badge bg-[#00F0FF]/10 text-[#00F0FF] text-xs">
                  <Beef size={12} />
                  {meal.protein}g
                </span>
                <span className="meal-badge bg-[#CCFF00]/10 text-[#CCFF00] text-xs">
                  <Wheat size={12} />
                  {meal.carbs}g
                </span>
                <span className="meal-badge bg-[#A855F7]/10 text-[#A855F7] text-xs">
                  <Droplet size={12} />
                  {meal.fats}g
                </span>
              </div>

              {/* Corner accent for lunch on Friday */}
              {selectedDay === 6 && meal.name === 'الغداء' && (
                <div className="absolute top-0 left-0 w-20 h-20 bg-gradient-to-br from-[#EC4899]/20 to-transparent rounded-br-full" />
              )}
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Daily Summary */}
      <motion.div className="glass-card p-5 w-full" variants={itemVariants}>
        <h4 className="text-[#FAFAFA] font-semibold mb-4 text-sm">ملخص يوم {dayPlan.day}</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-[#CCFF00] font-bold text-lg">{dayPlan.totalCalories}</div>
            <div className="text-[#D4D4D8] text-xs">إجمالي السعرات</div>
          </div>
          <div className="text-center">
            <div className="text-[#00F0FF] font-bold text-lg">{dayPlan.totalProtein}g</div>
            <div className="text-[#D4D4D8] text-xs">إجمالي البروتين</div>
            <div className="progress-bar mt-2 max-w-[80px] mx-auto">
              <div
                className="progress-bar-fill bg-[#00F0FF]"
                style={{ width: `${Math.min((dayPlan.totalProtein / 130) * 100, 100)}%` }}
              />
            </div>
          </div>
          <div className="text-center">
            <div className="text-[#CCFF00] font-bold text-lg">{dayPlan.totalCarbs}g</div>
            <div className="text-[#D4D4D8] text-xs">إجمالي الكارب</div>
          </div>
          <div className="text-center">
            <div className="text-[#A855F7] font-bold text-lg">{dayPlan.totalFats}g</div>
            <div className="text-[#D4D4D8] text-xs">إجمالي الدهون</div>
          </div>
        </div>
      </motion.div>

      {/* Weekly Overview - Cards instead of Table for mobile */}
      <motion.div className="w-full" variants={itemVariants}>
        <h4 className="text-[#FAFAFA] font-semibold mb-4 text-sm">نظرة عامة على الأسبوع</h4>
        {/* Desktop: Table */}
        <div className="hidden md:block glass-card p-5 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#27272A]">
                <th className="text-right py-3 text-[#D4D4D8] font-medium">اليوم</th>
                <th className="text-center py-3 text-[#D4D4D8] font-medium">السعرات</th>
                <th className="text-center py-3 text-[#D4D4D8] font-medium">البروتين</th>
                <th className="text-center py-3 text-[#D4D4D8] font-medium">الكارب</th>
                <th className="text-center py-3 text-[#D4D4D8] font-medium">الدهون</th>
              </tr>
            </thead>
            <tbody>
              {weeklyMealPlan.map((dp, idx) => (
                <tr
                  key={idx}
                  className={`border-b border-[#27272A]/50 cursor-pointer transition-colors ${
                    selectedDay === idx ? 'bg-[#CCFF00]/5' : 'hover:bg-white/5'
                  }`}
                  onClick={() => setSelectedDay(idx)}
                >
                  <td className="py-3 text-[#FAFAFA] font-medium">{dp.day}</td>
                  <td className="py-3 text-center text-[#CCFF00]">{dp.totalCalories}</td>
                  <td className="py-3 text-center text-[#00F0FF]">{dp.totalProtein}g</td>
                  <td className="py-3 text-center text-[#CCFF00]">{dp.totalCarbs}g</td>
                  <td className="py-3 text-center text-[#A855F7]">{dp.totalFats}g</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile: Stacked Cards */}
        <div className="md:hidden space-y-2">
          {weeklyMealPlan.map((dp, idx) => (
            <div
              key={idx}
              className={`glass-card p-4 cursor-pointer transition-colors ${
                selectedDay === idx ? 'bg-[#CCFF00]/5 border-[#CCFF00]/30' : ''
              }`}
              onClick={() => setSelectedDay(idx)}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[#FAFAFA] font-semibold text-sm">{dp.day}</span>
                <span className="text-[#CCFF00] font-bold text-sm">{dp.totalCalories} سعرة</span>
              </div>
              <div className="flex gap-3 text-xs">
                <span className="text-[#00F0FF]">بروتين: {dp.totalProtein}g</span>
                <span className="text-[#CCFF00]">كارب: {dp.totalCarbs}g</span>
                <span className="text-[#A855F7]">دهون: {dp.totalFats}g</span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
