import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Search, AlertTriangle, Activity, ChevronRight } from 'lucide-react';

const steps = [
  { icon: Shield, title: 'Welcome to SafeNet', desc: 'Wi-Fi threat detection to keep you safe on public networks', color: 'text-blue-400' },
  { icon: Search, title: 'Real-Time Scanning', desc: 'Automatically detect and analyze all nearby Wi-Fi networks', color: 'text-purple-400' },
  { icon: AlertTriangle, title: 'Threat Analysis', desc: 'Identifies Evil Twin attacks, rogue APs, and MITM threats', color: 'text-red-400' },
  { icon: Activity, title: 'Live Dashboard', desc: 'Monitor threats in real-time with interactive charts and maps', color: 'text-green-400' },
];

export default function Onboarding({ onComplete }) {
  const [step, setStep] = useState(0);
  const { icon: Icon, title, desc, color } = steps[step];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-4">
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
          className="max-w-md w-full"
        >
          <div className="bg-slate-900/50 border border-slate-800 backdrop-blur rounded-xl p-8 text-center space-y-6">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="mx-auto w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center"
            >
              <Icon className={`w-10 h-10 ${color}`} />
            </motion.div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-3">{title}</h2>
              <p className="text-slate-400 text-base">{desc}</p>
            </div>

            <div className="flex justify-center gap-2">
              {steps.map((_, i) => (
                <div key={i} className={`h-2 rounded-full transition-all ${i === step ? 'w-8 bg-blue-500' : 'w-2 bg-slate-700'}`} />
              ))}
            </div>

            <div className="flex gap-3">
              {step > 0 && (
                <button
                  onClick={() => setStep(step - 1)}
                  className="flex-1 px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white hover:bg-slate-700 transition-colors"
                >
                  Back
                </button>
              )}
              <button
                onClick={() => (step < steps.length - 1 ? setStep(step + 1) : onComplete())}
                className="flex-1 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700 transition-colors flex items-center justify-center"
              >
                {step < steps.length - 1 ? 'Next' : 'Get Started'}
                <ChevronRight className="ml-2 w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
