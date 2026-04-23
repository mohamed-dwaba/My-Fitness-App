import { motion } from 'framer-motion';
import { Home, Calculator, Utensils, Dumbbell, HeartPulse, BookOpen, Sun, Moon } from 'lucide-react';
import type { SectionType } from '../types';
import { useTheme } from '../context/ThemeContext';

interface SidebarProps {
  activeSection: SectionType;
  onNavigate: (section: SectionType) => void;
}

const navItems: { id: SectionType; label: string; icon: React.ReactNode }[] = [
  { id: 'home', label: 'الرئيسية', icon: <Home size={22} /> },
  { id: 'calculator', label: 'الحاسبة', icon: <Calculator size={22} /> },
  { id: 'meals', label: 'الوجبات', icon: <Utensils size={22} /> },
  { id: 'workouts', label: 'التمارين', icon: <Dumbbell size={22} /> },
  { id: 'cardio', label: 'الكارديو', icon: <HeartPulse size={22} /> },
  { id: 'learn', label: 'التعلم', icon: <BookOpen size={22} /> },
];

export default function Sidebar({ activeSection, onNavigate }: SidebarProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      {/* Desktop Sidebar */}
      <nav
        className="fixed right-0 top-0 h-full w-20 border-l z-50 hidden md:flex flex-col items-center py-8 gap-2"
        style={{
          background: 'var(--bg-sidebar)',
          borderColor: 'var(--color-sidebar-border)',
        }}
      >
        <div className="mb-8">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#CCFF00] to-[#00F0FF] flex items-center justify-center">
            <span className="text-[#09090B] font-extrabold text-lg">ن</span>
          </div>
        </div>

        {navItems.map((item) => (
          <motion.button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`nav-item ${activeSection === item.id ? 'active' : ''}`}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            {item.icon}
            <span className="nav-tooltip">{item.label}</span>
            {activeSection === item.id && (
              <motion.div
                className="absolute -left-1 w-1 h-6 bg-gradient-to-b from-[#CCFF00] to-[#00F0FF] rounded-full"
                layoutId="activeIndicator"
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              />
            )}
          </motion.button>
        ))}

        {/* Theme Toggle — Desktop */}
        <div className="mt-auto">
          <motion.button
            onClick={toggleTheme}
            className="nav-item relative"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              key={theme}
              initial={{ rotate: -30, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {theme === 'dark' ? <Sun size={22} /> : <Moon size={22} />}
            </motion.div>
            <span className="nav-tooltip">{theme === 'dark' ? 'وضع فاتح' : 'وضع داكن'}</span>
          </motion.button>
        </div>
      </nav>

      {/* Mobile Bottom Bar */}
      <nav
        className="fixed bottom-0 left-0 right-0 h-16 backdrop-blur-lg border-t z-50 flex md:hidden items-center justify-around px-2"
        style={{
          background: 'var(--bg-sidebar)',
          borderColor: 'var(--color-sidebar-border)',
        }}
      >
        {navItems.map((item) => (
          <motion.button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`flex flex-col items-center gap-1 px-3 py-1 rounded-lg transition-colors ${
              activeSection === item.id ? 'text-[#CCFF00]' : ''
            }`}
            style={activeSection === item.id ? {} : { color: 'var(--color-text-secondary)' }}
            whileTap={{ scale: 0.9 }}
          >
            {item.icon}
            <span className="text-[10px] font-medium">{item.label}</span>
          </motion.button>
        ))}

        {/* Theme Toggle — Mobile */}
        <motion.button
          onClick={toggleTheme}
          className="flex flex-col items-center gap-1 px-3 py-1 rounded-lg transition-colors"
          style={{ color: 'var(--color-text-secondary)' }}
          whileTap={{ scale: 0.9 }}
        >
          <motion.div
            key={theme}
            initial={{ rotate: -30, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            {theme === 'dark' ? <Sun size={22} /> : <Moon size={22} />}
          </motion.div>
          <span className="text-[10px] font-medium">{theme === 'dark' ? 'فاتح' : 'داكن'}</span>
        </motion.button>
      </nav>
    </>
  );
}
