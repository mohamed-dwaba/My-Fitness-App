import { motion } from 'framer-motion';
import {
  Brain,
  Beef,
  Wheat,
  Droplet,
  Moon,
  Pill,
  TrendingUp,
  RefreshCw,
  Lightbulb,
  Droplets,
  Coffee,
} from 'lucide-react';
import { learnCards } from '../data';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.04 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.18 } },
};

const iconMap: Record<string, React.ReactNode> = {
  'Brain': <Brain size={24} />,
  'Beef': <Beef size={24} />,
  'Wheat': <Wheat size={24} />,
  'Droplet': <Droplet size={24} />,
  'Moon': <Moon size={24} />,
  'Pill': <Pill size={24} />,
  'TrendingUp': <TrendingUp size={24} />,
  'RefreshCw': <RefreshCw size={24} />,
};

const extraTips = [
  {
    icon: <Droplets size={24} />,
    title: 'شرب المياه',
    color: '#00F0FF',
    content: 'هدفك: 3-4 لتر ماء يومياً. المياه تساعد في حرق الدهون، نقل العناصر الغذائية، وتقليل الشعور بالجوع. اشرب كوب ماء قبل كل وجبة.',
  },
  {
    icon: <Moon size={24} />,
    title: 'النوم',
    color: '#A855F7',
    content: '7-9 ساعات نوم يومياً. النوم الجيد يرفع التستوستيرون وهرمون النمو، ويخفض الكورتيزول والجوع. أنظم ساعة نومك ولا تستخدم الجوال قبل النوم بساعة.',
  },
  {
    icon: <Coffee size={24} />,
    title: 'الكافيين',
    color: '#F59E0B',
    content: '200-400mg كافيين يومياً قبل التمرين بـ 30-60 دقيقة يحسن الأداء والتركيز. لا تتجاوز 400mg ولا تشرب قهوة بعد الساعة 4 مساءً.',
  },
  {
    icon: <Lightbulb size={24} />,
    title: 'الاستمرارية',
    color: '#CCFF00',
    content: 'النتائج تأتي من الاستمرارية لا الكمال. لو أخطأت يوماً واحداً لا تهتم — ارجع للنظام مباشرة. التقدم البطيء أفضل من عدم التقدم.',
  },
];

export default function Learn() {
  return (
    <motion.div
      className="space-y-6 pb-20 md:pb-0 w-full min-w-0"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.h2 className="section-title" variants={itemVariants}>
        📚 فهم أكثر لتحقق أكثر
      </motion.h2>

      <motion.p className="text-[#D4D4D8]" variants={itemVariants}>
        تعلم المبادئ العلمية وراء نظامك الرياضي — كلما فهمت أكثر، التزمت أكثر وحققت نتائج أفضل.
      </motion.p>

      {/* Learn Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {learnCards.map((card, i) => (
          <motion.div
            key={i}
            className="glass-card p-5 group"
            variants={itemVariants}
            whileHover={{ y: -4, scale: 1.01 }}
          >
            <div className="flex items-start gap-4">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-110"
                style={{ backgroundColor: `${card.color}15`, color: card.color }}
              >
                {iconMap[card.icon] || <Lightbulb size={24} />}
              </div>
              <div className="flex-1">
                <h4 className="text-[#FAFAFA] font-semibold mb-2">{card.title}</h4>
                <p className="text-[#D4D4D8] text-sm leading-relaxed">{card.content}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Extra Tips Section */}
      <motion.h3 className="text-xl font-bold text-[#FAFAFA] mt-8 mb-4" variants={itemVariants}>
        💡 نصائح إضافية
      </motion.h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {extraTips.map((tip, i) => (
          <motion.div
            key={i}
            className="glass-card p-5"
            variants={itemVariants}
            
          >
            <div className="flex items-center gap-3 mb-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: `${tip.color}15`, color: tip.color }}
              >
                {tip.icon}
              </div>
              <h4 className="text-[#FAFAFA] font-semibold">{tip.title}</h4>
            </div>
            <p className="text-[#D4D4D8] text-sm leading-relaxed">{tip.content}</p>
          </motion.div>
        ))}
      </div>

      {/* Weekly Checklist */}
      <motion.div className="glass-card p-6" variants={itemVariants}>
        <h4 className="text-[#FAFAFA] font-semibold mb-4">✅ قائمة المراجعة الأسبوعية</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[#D4D4D8] text-sm">
          {[
            'هل التزمت بالسعرات المستهدفة 6/7 أيام؟',
            'هل أكملت 3 تمارين جيم هذا الأسبوع؟',
            'هل عملت 2-3 جلسات كارديو؟',
            'هل شربت 3+ لتر ماء يومياً؟',
            'هل نمت 7-9 ساعات كل ليلة؟',
            'هل سجلت أوزانك وكرراتك؟',
            'هل أخذت يوم راحة كامل؟',
            'هل تناولت البروتين المستهدف؟',
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3 bg-[#09090B]/50 p-3 rounded-xl">
              <div className="w-5 h-5 rounded border border-[#27272A] flex items-center justify-center shrink-0">
                <span className="text-[#CCFF00] text-xs">✓</span>
              </div>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Motivational Quote */}
      <motion.div
        className="glass-card p-6 text-center relative overflow-hidden"
        variants={itemVariants}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#CCFF00]/5 via-transparent to-[#00F0FF]/5" />
        <div className="relative z-10">
          <p className="text-[#FAFAFA] text-lg font-semibold italic mb-2">
            "النتيجة الوحيدة المستحيلة هي التي لا تبدأ"
          </p>
          <p className="text-[#D4D4D8] text-sm">
            رحلتك بدأت الآن — كل يوم التزام هو خطوة نحو هدفك. ثق بالعملية واستمتع بالطريق! 💪
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
