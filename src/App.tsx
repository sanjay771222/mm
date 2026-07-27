import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Landing from '@/components/Landing';
import Dashboard from '@/components/Dashboard';

type Screen = 'landing' | 'dashboard';

export default function App() {
  const [screen, setScreen] = useState<Screen>('landing');

  return (
    <AnimatePresence mode="wait">
      {screen === 'landing' ? (
        <motion.div
          key="landing"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <Landing onEnterDashboard={() => setScreen('dashboard')} />
        </motion.div>
      ) : (
        <motion.div
          key="dashboard"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <Dashboard onExit={() => setScreen('landing')} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
