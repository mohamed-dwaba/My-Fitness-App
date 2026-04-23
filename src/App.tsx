import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Sidebar from './components/Sidebar';
import Home from './sections/Home';
import Calculator from './sections/Calculator';
import MealPlan from './sections/MealPlan';
import Workouts from './sections/Workouts';
import Cardio from './sections/Cardio';
import Learn from './sections/Learn';
import type { SectionType } from './types';
import { ThemeProvider } from './context/ThemeContext';

const sectionComponents: Record<SectionType, React.FC<{ onNavigate: (s: SectionType) => void }>> = {
  home: Home,
  calculator: Calculator,
  meals: MealPlan,
  workouts: Workouts,
  cardio: Cardio,
  learn: Learn,
};

const pageVariants = {
  initial: { opacity: 0, x: 16 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.18, ease: 'easeOut' as const } },
  exit: { opacity: 0, x: -16, transition: { duration: 0.12 } },
};

function AppInner() {
  const [activeSection, setActiveSection] = useState<SectionType>('home');

  const CurrentSection = sectionComponents[activeSection];

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--bg-void)' }}>
      <Sidebar activeSection={activeSection} onNavigate={setActiveSection} />

      {/* Main Content */}
      <main className="flex-1 mr-0 md:mr-20 min-h-screen min-w-0 overflow-x-hidden">
        <div className="max-w-5xl mx-auto p-4 md:p-8 lg:p-10 w-full min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              <CurrentSection onNavigate={setActiveSection} />
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppInner />
    </ThemeProvider>
  );
}
