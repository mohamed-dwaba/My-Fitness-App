import { motion } from 'framer-motion';
import { Clock, HeartPulse, Timer, Zap, Wind, Info } from 'lucide-react';
import { cardioSchedule } from '../data';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.04 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.18 } },
};

const intensityColors: Record<string, string> = {
  'عالية': '#EC4899',
  'منخفضة': '#00F0FF',
  '—': '#27272A',
};

const typeColors: Record<string, string> = {
  'HIIT': '#EC4899',
  'LISS': '#00F0FF',
  'راحة': '#27272A',
};

export default function Cardio() {
  return (
    <motion.div
      className="space-y-6 pb-20 md:pb-0 w-full min-w-0"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.h2 className="section-title" variants={itemVariants}>
        🏃 جدول الكارديو الأسبوعي
      </motion.h2>

      {/* Hero Image */}
      <motion.div className="glass-card overflow-hidden h-48 md:h-56 relative" variants={itemVariants}>
        <img src="/cardio_hero.jpg" alt="كارديو" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-transparent" />
        <div className="absolute bottom-4 right-4">
          <h3 className="text-[#FAFAFA] font-bold text-lg">كارديو ذكي — نتائج أسرع</h3>
          <p className="text-[#D4D4D8] text-sm">HIIT + LISS للحصول على أفضل حرق للدهون</p>
        </div>
      </motion.div>

      {/* Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.div className="glass-card p-5" variants={itemVariants} >
          <div className="w-12 h-12 rounded-xl bg-[#00F0FF]/10 flex items-center justify-center mb-4">
            <Clock size={24} className="text-[#00F0FF]" />
          </div>
          <h4 className="text-[#FAFAFA] font-semibold mb-2">أفضل وقت</h4>
          <p className="text-[#D4D4D8] text-sm">
            بعد التمرين مباشرة (10-15 دقيقة) أو على معدة فارغة صباحاً للـ LISS. HIIT يفصله 6 ساعات عن تمرين الأوزان.
          </p>
        </motion.div>

        <motion.div className="glass-card p-5" variants={itemVariants} >
          <div className="w-12 h-12 rounded-xl bg-[#EC4899]/10 flex items-center justify-center mb-4">
            <HeartPulse size={24} className="text-[#EC4899]" />
          </div>
          <h4 className="text-[#FAFAFA] font-semibold mb-2">النوع الموصى</h4>
          <p className="text-[#D4D4D8] text-sm">
            HIIT: 2-3 مرات أسبوعياً (حرق سريع) + LISS: 1-2 مرة (حرق دهون مباشر). التنوع مفتاح النتائج.
          </p>
        </motion.div>

        <motion.div className="glass-card p-5" variants={itemVariants} >
          <div className="w-12 h-12 rounded-xl bg-[#CCFF00]/10 flex items-center justify-center mb-4">
            <Timer size={24} className="text-[#CCFF00]" />
          </div>
          <h4 className="text-[#FAFAFA] font-semibold mb-2">المدة</h4>
          <p className="text-[#D4D4D8] text-sm">
            HIIT: 15-20 دقيقة فقط (كافي جداً!) | LISS: 30-45 دقيقة بوتيرة مريحة
          </p>
        </motion.div>
      </div>

      {/* Weekly Schedule - Desktop: Table, Mobile: Cards */}
      <motion.div variants={itemVariants}>
        <h4 className="text-[#FAFAFA] font-semibold mb-4 flex items-center gap-2">
          <Zap size={18} className="text-[#CCFF00]" />
          الجدول الأسبوعي
        </h4>
        {/* Desktop Table */}
        <div className="hidden md:block glass-card p-5 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#27272A]">
                <th className="text-right py-3 px-3 text-[#D4D4D8] font-medium">اليوم</th>
                <th className="text-center py-3 px-3 text-[#D4D4D8] font-medium">النوع</th>
                <th className="text-center py-3 px-3 text-[#D4D4D8] font-medium">المدة</th>
                <th className="text-center py-3 px-3 text-[#D4D4D8] font-medium">الشدة</th>
                <th className="text-right py-3 px-3 text-[#D4D4D8] font-medium">ملاحظات</th>
              </tr>
            </thead>
            <tbody>
              {cardioSchedule.map((day, i) => (
                <tr key={i} className="border-b border-[#27272A]/50 hover:bg-white/5 transition-colors">
                  <td className="py-3 px-3 text-[#FAFAFA] font-medium">{day.day}</td>
                  <td className="py-3 px-3 text-center">
                    {day.type !== 'راحة' ? (
                      <span
                        className="meal-badge"
                        style={{
                          backgroundColor: `${typeColors[day.type]}15`,
                          color: typeColors[day.type],
                        }}
                      >
                        {day.type === 'HIIT' && <Zap size={12} />}
                        {day.type === 'LISS' && <Wind size={12} />}
                        {day.type}
                      </span>
                    ) : (
                      <span className="text-[#D4D4D8]">—</span>
                    )}
                  </td>
                  <td className="py-3 px-3 text-center text-[#FAFAFA]">{day.duration}</td>
                  <td className="py-3 px-3 text-center">
                    {day.intensity !== '—' ? (
                      <span
                        className="meal-badge"
                        style={{
                          backgroundColor: `${intensityColors[day.intensity]}15`,
                          color: intensityColors[day.intensity],
                        }}
                      >
                        {day.intensity}
                      </span>
                    ) : (
                      <span className="text-[#D4D4D8]">—</span>
                    )}
                  </td>
                  <td className="py-3 px-3 text-[#D4D4D8] text-right">{day.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Mobile Cards */}
        <div className="md:hidden space-y-2">
          {cardioSchedule.map((day, i) => (
            <div key={i} className="glass-card p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[#FAFAFA] font-semibold text-sm">{day.day}</span>
                {day.type !== 'راحة' ? (
                  <span
                    className="meal-badge text-xs"
                    style={{
                      backgroundColor: `${typeColors[day.type]}15`,
                      color: typeColors[day.type],
                    }}
                  >
                    {day.type === 'HIIT' && <Zap size={10} />}
                    {day.type === 'LISS' && <Wind size={10} />}
                    {day.type}
                  </span>
                ) : (
                  <span className="text-[#D4D4D8] text-xs">راحة</span>
                )}
              </div>
              {day.duration !== '—' && (
                <div className="flex gap-3 text-xs text-[#D4D4D8]">
                  <span>⏱️ {day.duration}</span>
                  <span style={{ color: intensityColors[day.intensity] || '#D4D4D8' }}>🔥 {day.intensity}</span>
                </div>
              )}
              {day.notes && <p className="text-[#D4D4D8]/70 text-xs mt-1">{day.notes}</p>}
            </div>
          ))}
        </div>
      </motion.div>

      {/* HIIT vs LISS Explanation */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <motion.div className="glass-card p-5 border-t-2 border-t-[#EC4899]" variants={itemVariants}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-[#EC4899]/10 flex items-center justify-center">
              <Zap size={20} className="text-[#EC4899]" />
            </div>
            <h4 className="text-[#FAFAFA] font-bold">HIIT</h4>
            <span className="text-[#EC4899] text-xs">(High Intensity Interval Training)</span>
          </div>
          <ul className="space-y-2 text-[#D4D4D8] text-sm">
            <li className="flex items-start gap-2">
              <span className="text-[#EC4899] mt-1">•</span>
              فترات قصيرة من الجهد العالي (30-60 ثانية)
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#EC4899] mt-1">•</span>
              فترات راحة قصيرة (30-60 ثانية)
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#EC4899] mt-1">•</span>
              يحرق سعرات أكثر في وقت أقل
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#EC4899] mt-1">•</span>
              يستمر حرق السعرات بعد التمرين (EPOC)
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#EC4899] mt-1">•</span>
              مثال: Sprint على جهاز المشي 30s سريع / 30s بطيء
            </li>
          </ul>
        </motion.div>

        <motion.div className="glass-card p-5 border-t-2 border-t-[#00F0FF]" variants={itemVariants}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-[#00F0FF]/10 flex items-center justify-center">
              <Wind size={20} className="text-[#00F0FF]" />
            </div>
            <h4 className="text-[#FAFAFA] font-bold">LISS</h4>
            <span className="text-[#00F0FF] text-xs">(Low Intensity Steady State)</span>
          </div>
          <ul className="space-y-2 text-[#D4D4D8] text-sm">
            <li className="flex items-start gap-2">
              <span className="text-[#00F0FF] mt-1">•</span>
              وتيرة ثابتة ومريحة (يمكنك التحدث أثناءه)
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#00F0FF] mt-1">•</span>
              مدة أطول (30-45 دقيقة)
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#00F0FF] mt-1">•</span>
              يحرق الدهون مباشرة كمصدر للطاقة
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#00F0FF] mt-1">•</span>
              أقل إجهاداً على المفاصل والجهاز العصبي
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#00F0FF] mt-1">•</span>
              مثال: مشي سريع أو دراجة هوائية بوتيرة مريحة
            </li>
          </ul>
        </motion.div>
      </div>

      {/* Additional Tips */}
      <motion.div className="glass-card p-5" variants={itemVariants}>
        <div className="flex items-center gap-3 mb-4">
          <Info size={20} className="text-[#CCFF00]" />
          <h4 className="text-[#FAFAFA] font-semibold">نصائح الكارديو</h4>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[#D4D4D8] text-sm">
          <div className="space-y-2">
            <p>• ابدأ بـ 5 دقائق تسخين قبل أي كارديو</p>
            <p>• لا تبالغ في الكارديو — أكثر ليس دائماً أفضل</p>
            <p>• اشرب ماء أثناء وبعد الكارديو</p>
          </div>
          <div className="space-y-2">
            <p>• إذا شعرت بالإرهاق المستمر، قلل الكارديو</p>
            <p>• يوم الراحة مهم جداً للتعافي</p>
            <p>• سجل دقائق الكارديو كل أسبوع</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
