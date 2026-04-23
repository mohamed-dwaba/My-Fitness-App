import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { userProfile, calculatedData } from '../data';

interface CalculatorResult {
  tdee: number;
  targetCalories: number;
  deficit: number;
  protein: number;
  carbs: number;
  fats: number;
  proteinPercent: number;
  carbsPercent: number;
  fatsPercent: number;
  bmr: number;
}

const activityMultipliers: Record<string, number> = {
  'قليل الحركة (مكتبي)': 1.2,
  'نشاط خفيف (1-2 يوم/أسبوع)': 1.375,
  'نشاط متوسط (3-5 يوم/أسبوع)': 1.55,
  'نشاط عالٍ (6-7 يوم/أسبوع)': 1.725,
  'رياضي محترف': 1.9,
};

const goalDeficits: Record<string, number> = {
  'خسارة وزن سريعة (-750 سعرة)': -750,
  'خسارة وزن معتدلة (-500 سعرة)': -500,
  'خسارة وزن بطيئة (-250 سعرة)': -250,
  'الحفاظ على الوزن': 0,
  'زيادة وزن (+300 سعرة)': 300,
};

const COLORS = ['#00F0FF', '#CCFF00', '#A855F7'];

export default function Calculator() {
  const [weight, setWeight] = useState(userProfile.weight);
  const [height, setHeight] = useState(userProfile.height);
  const [age, setAge] = useState(userProfile.age);
  const [gender, setGender] = useState(userProfile.gender);
  const [activity, setActivity] = useState(userProfile.activityLevel);
  const [goal, setGoal] = useState(userProfile.goal);
  const [result, setResult] = useState<CalculatorResult | null>(null);
  const [showResult, setShowResult] = useState(true);

  // Pre-fill with default calculation
  useState(() => {
    setResult({
      tdee: calculatedData.tdee,
      targetCalories: calculatedData.targetCalories,
      deficit: calculatedData.deficit,
      protein: calculatedData.protein,
      carbs: calculatedData.carbs,
      fats: calculatedData.fats,
      proteinPercent: calculatedData.proteinPercent,
      carbsPercent: calculatedData.carbsPercent,
      fatsPercent: calculatedData.fatsPercent,
      bmr: calculatedData.bmr,
    });
  });

  const calculate = () => {
    const bmr =
      gender === 'ذكر'
        ? 10 * weight + 6.25 * height - 5 * age + 5
        : 10 * weight + 6.25 * height - 5 * age - 161;

    const multiplier = activityMultipliers[activity] || 1.55;
    const tdee = Math.round(bmr * multiplier);
    const deficit = goalDeficits[goal] || -500;
    const targetCalories = tdee + deficit;

    // Macro calculation
    const proteinGrams = Math.round(weight * 2.2);
    const proteinCals = proteinGrams * 4;
    const fatsGrams = Math.round((targetCalories * 0.25) / 9);
    const fatsCals = fatsGrams * 9;
    const carbsCals = targetCalories - proteinCals - fatsCals;
    const carbsGrams = Math.round(carbsCals / 4);

    const proteinPercent = Math.round((proteinCals / targetCalories) * 100);
    const carbsPercent = Math.round((carbsCals / targetCalories) * 100);
    const fatsPercent = 100 - proteinPercent - carbsPercent;

    setResult({
      bmr: Math.round(bmr),
      tdee,
      targetCalories,
      deficit: Math.abs(deficit),
      protein: proteinGrams,
      carbs: carbsGrams,
      fats: fatsGrams,
      proteinPercent,
      carbsPercent,
      fatsPercent,
    });
    setShowResult(true);
  };

  const pieData = result
    ? [
        { name: 'بروتين', value: result.proteinPercent },
        { name: 'كارب', value: result.carbsPercent },
        { name: 'دهون', value: result.fatsPercent },
      ]
    : [];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.04 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.18 } },
  };

  return (
    <motion.div
      className="space-y-6 pb-20 md:pb-0 w-full min-w-0"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.h2 className="section-title" variants={itemVariants}>
        📊 حاسبة السعرات والماكروز
      </motion.h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full min-w-0">
        {/* Calculator Form */}
        <motion.div className="glass-card p-6" variants={itemVariants}>
          <h3 className="text-[#FAFAFA] font-semibold mb-5">بياناتك</h3>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[#D4D4D8] text-sm mb-2">الوزن (كجم)</label>
                <input
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(Number(e.target.value))}
                  className="w-full bg-[#09090B] border border-[#27272A] rounded-xl px-4 py-3 text-[#FAFAFA] focus:border-[#CCFF00] focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-[#D4D4D8] text-sm mb-2">الطول (سم)</label>
                <input
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value))}
                  className="w-full bg-[#09090B] border border-[#27272A] rounded-xl px-4 py-3 text-[#FAFAFA] focus:border-[#CCFF00] focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[#D4D4D8] text-sm mb-2">العمر</label>
                <input
                  type="number"
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="w-full bg-[#09090B] border border-[#27272A] rounded-xl px-4 py-3 text-[#FAFAFA] focus:border-[#CCFF00] focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-[#D4D4D8] text-sm mb-2">الجنس</label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className="w-full bg-[#09090B] border border-[#27272A] rounded-xl px-4 py-3 text-[#FAFAFA] focus:border-[#CCFF00] focus:outline-none transition-colors"
                >
                  <option value="ذكر">ذكر</option>
                  <option value="أنثى">أنثى</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[#D4D4D8] text-sm mb-2">مستوى النشاط</label>
              <select
                value={activity}
                onChange={(e) => setActivity(e.target.value)}
                className="w-full bg-[#09090B] border border-[#27272A] rounded-xl px-4 py-3 text-[#FAFAFA] focus:border-[#CCFF00] focus:outline-none transition-colors"
              >
                {Object.keys(activityMultipliers).map((k) => (
                  <option key={k} value={k}>{k}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[#D4D4D8] text-sm mb-2">الهدف</label>
              <select
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                className="w-full bg-[#09090B] border border-[#27272A] rounded-xl px-4 py-3 text-[#FAFAFA] focus:border-[#CCFF00] focus:outline-none transition-colors text-sm md:text-base"
              >
                {Object.keys(goalDeficits).map((k) => (
                  <option key={k} value={k}>{k}</option>
                ))}
              </select>
            </div>

            <motion.button
              className="gradient-btn w-full mt-4"
              onClick={calculate}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              احسب
            </motion.button>
          </div>
        </motion.div>

        {/* Results Display */}
        <AnimatePresence>
          {showResult && result && (
            <motion.div
              className="space-y-4"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.15 }}
            >
              <div className="glass-card p-6">
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="text-center">
                    <div className="text-[#CCFF00] text-2xl font-extrabold">{result.tdee.toLocaleString()}</div>
                    <div className="text-[#D4D4D8] text-xs mt-1">TDEE سعرة</div>
                  </div>
                  <div className="text-center">
                    <div className="text-[#00F0FF] text-2xl font-extrabold">{result.targetCalories.toLocaleString()}</div>
                    <div className="text-[#D4D4D8] text-xs mt-1">السعرات المستهدفة</div>
                  </div>
                  <div className="text-center">
                    <div className="text-[#F59E0B] text-2xl font-extrabold">{result.deficit}</div>
                    <div className="text-[#D4D4D8] text-xs mt-1">عجز سعري</div>
                  </div>
                </div>

                {/* Macros */}
                <h4 className="text-[#FAFAFA] font-semibold mb-4">الماكروز المستهدفة</h4>
                <div className="space-y-3 mb-6">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-[#00F0FF]">بروتين</span>
                      <span className="text-[#FAFAFA] font-semibold">{result.protein}g ({result.proteinPercent}%)</span>
                    </div>
                    <div className="progress-bar">
                      <motion.div
                        className="progress-bar-fill bg-[#00F0FF]"
                        initial={{ width: 0 }}
                        animate={{ width: `${result.proteinPercent}%` }}
                        transition={{ duration: 0.8, delay: 0.05 }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-[#CCFF00]">كربوهيدرات</span>
                      <span className="text-[#FAFAFA] font-semibold">{result.carbs}g ({result.carbsPercent}%)</span>
                    </div>
                    <div className="progress-bar">
                      <motion.div
                        className="progress-bar-fill bg-[#CCFF00]"
                        initial={{ width: 0 }}
                        animate={{ width: `${result.carbsPercent}%` }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-[#A855F7]">دهون</span>
                      <span className="text-[#FAFAFA] font-semibold">{result.fats}g ({result.fatsPercent}%)</span>
                    </div>
                    <div className="progress-bar">
                      <motion.div
                        className="progress-bar-fill bg-[#A855F7]"
                        initial={{ width: 0 }}
                        animate={{ width: `${result.fatsPercent}%` }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                      />
                    </div>
                  </div>
                </div>

                {/* Pie Chart */}
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={40}
                        outerRadius={70}
                        dataKey="value"
                        animationBegin={200}
                        animationDuration={800}
                      >
                        {pieData.map((_, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          background: '#121214',
                          border: '1px solid #27272A',
                          borderRadius: '8px',
                          color: '#FAFAFA',
                        }}
                        formatter={(value: number) => [`${value}%`, '']}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                {/* Legend */}
                <div className="flex justify-center gap-6 mt-2">
                  {pieData.map((entry, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                      <span className="text-[#D4D4D8] text-sm">{entry.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Formula Info */}
              <motion.div
                className="glass-card p-5 text-sm text-[#D4D4D8]"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <h4 className="text-[#FAFAFA] font-semibold mb-3">🔬 المعادلات المستخدمة</h4>
                <p className="mb-2">BMR (معدل الأيض الأساسي) = (10 × الوزن) + (6.25 × الطول) - (5 × العمر) + 5</p>
                <p className="mb-2">TDEE = BMR × معامل النشاط</p>
                <p>الهدف = TDEE + عجز/فائض السعرات</p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
