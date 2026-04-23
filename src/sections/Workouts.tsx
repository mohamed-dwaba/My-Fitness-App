import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dumbbell, ChevronDown, Clock, RotateCcw, Info } from 'lucide-react';
import { workoutPlan } from '../data';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.04 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.18 } },
};

export default function Workouts() {
  const [selectedWorkout, setSelectedWorkout] = useState<number | null>(0);

  return (
    <motion.div
      className="space-y-6 pb-20 md:pb-0 w-full min-w-0"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.h2
        className="section-title"
        variants={itemVariants}
        style={{ color: 'var(--color-text-primary)' }}
      >
        💪 برنامج التمارين — 3 أيام أسبوعياً
      </motion.h2>

      {/* Hero Image */}
      <motion.div className="glass-card overflow-hidden h-48 md:h-64 relative" variants={itemVariants}>
        <img src="/workout_hero.jpg" alt="تمرين" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-transparent" />
        <div className="absolute bottom-4 right-4">
          <h3 className="text-[#FAFAFA] font-bold text-lg">نظام Push / Pull / Legs</h3>
          <p className="text-[#D4D4D8] text-sm">الأحد — الثلاثاء — الخميس</p>
        </div>
      </motion.div>

      {/* Cards grid — each card + its detail stacked in its own column */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
        {workoutPlan.map((workout, i) => (
          <motion.div key={i} variants={itemVariants} className="flex flex-col gap-3">
            {/* Card */}
            <div
              className={`glass-card p-5 cursor-pointer transition-all ${
                selectedWorkout === i ? 'ring-2 ring-opacity-50' : ''
              }`}
              style={selectedWorkout === i ? { '--tw-ring-color': workout.color } as React.CSSProperties : {}}
              onClick={() => setSelectedWorkout(selectedWorkout === i ? null : i)}
            >
              <div className="flex items-center justify-between mb-3">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${workout.color}15`, color: workout.color }}
                >
                  <Dumbbell size={24} />
                </div>
                <span className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                  {workout.day}
                </span>
              </div>
              <h4 className="font-bold text-lg mb-1" style={{ color: 'var(--color-text-primary)' }}>
                {workout.nameAr}
              </h4>
              <p className="text-sm mb-3" style={{ color: 'var(--color-text-secondary)' }}>
                {workout.focus}
              </p>
              <div className="flex items-center gap-2 text-xs">
                <span
                  className="meal-badge"
                  style={{ backgroundColor: `${workout.color}10`, color: workout.color }}
                >
                  {workout.exercises.length} تمارين
                </span>
                <ChevronDown
                  size={16}
                  className={`transition-transform ${selectedWorkout === i ? 'rotate-180' : ''}`}
                  style={{ color: 'var(--color-text-secondary)' }}
                />
              </div>
            </div>

            {/* Inline Detail — appears directly below this card */}
            <AnimatePresence>
              {selectedWorkout === i && (
                <motion.div
                  key={`detail-${i}`}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.15, ease: 'easeOut' }}
                  className="overflow-hidden"
                >
                  <div
                    className="glass-card p-5 border-t-2"
                    style={{ borderColor: workout.color }}
                  >
                    <h3 className="text-base font-bold mb-4" style={{ color: workout.color }}>
                      {workout.nameAr} — {workout.day}
                    </h3>

                    <div className="space-y-2">
                      {workout.exercises.map((exercise, j) => (
                        <motion.div
                          key={j}
                          className="exercise-row"
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: j * 0.03 }}
                        >
                          <div
                            className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0"
                            style={{
                              backgroundColor: `${workout.color}15`,
                              color: workout.color,
                            }}
                          >
                            {j + 1}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-medium text-xs" style={{ color: 'var(--color-text-primary)' }}>
                              {exercise.nameAr}
                            </div>
                            <div className="text-[11px]" style={{ color: 'var(--color-text-secondary)' }}>
                              {exercise.name}
                            </div>
                          </div>
                          <div className="flex flex-col items-end gap-1 text-[11px] shrink-0">
                            <span className="text-[#CCFF00] font-semibold">
                              {exercise.sets} × {exercise.reps}
                            </span>
                            <span className="flex items-center gap-1" style={{ color: 'var(--color-text-secondary)' }}>
                              <Clock size={10} />
                              {exercise.rest}
                            </span>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>

      {/* Tips Card */}
      <motion.div className="glass-card p-5" variants={itemVariants}>
        <div className="flex items-center gap-3 mb-4">
          <Info size={20} className="text-[#00F0FF]" />
          <h4 className="font-semibold" style={{ color: 'var(--color-text-primary)' }}>
            نصائح للتمرين
          </h4>
        </div>
        <ul className="space-y-3 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
          <li className="flex items-start gap-2">
            <RotateCcw size={16} className="text-[#CCFF00] mt-0.5 shrink-0" />
            <span>سجل أوزانك وكرراتك كل تمرين — حاول تتقدم كل أسبوع (Progressive Overload)</span>
          </li>
          <li className="flex items-start gap-2">
            <RotateCcw size={16} className="text-[#CCFF00] mt-0.5 shrink-0" />
            <span>خذ 2-3 دقائق راحة بين المجموعات الكبيرة (Squat, Deadlift, Bench)</span>
          </li>
          <li className="flex items-start gap-2">
            <RotateCcw size={16} className="text-[#CCFF00] mt-0.5 shrink-0" />
            <span>استخدم Full Range of Motion — الحركة الكاملة أفضل من الوزن الثقيل القصير</span>
          </li>
          <li className="flex items-start gap-2">
            <RotateCcw size={16} className="text-[#CCFF00] mt-0.5 shrink-0" />
            <span>تأكد من التسخين 5-10 دقائق قبل التمرين و الإطالة بعده</span>
          </li>
        </ul>
      </motion.div>
    </motion.div>
  );
}
