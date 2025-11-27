import { useState, useEffect } from 'react';
import { Trophy, RotateCcw, Target, Clock } from 'lucide-react';
import { Button } from './ui/button';
import { motion } from 'motion/react';

interface FinalCelebrationProps {
  stageProgress: {
    [key: number]: {
      completed: boolean;
      accuracy: number;
      timeSpent: number;
    };
  };
  onRestart: () => void;
}

export function FinalCelebration({ stageProgress, onRestart }: FinalCelebrationProps) {
  const [confetti, setConfetti] = useState<Array<{ id: number; x: number; delay: number }>>([]);

  useEffect(() => {
    // Generate confetti particles
    const particles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 0.5
    }));
    setConfetti(particles);
  }, []);

  const stages = Object.values(stageProgress);
  const totalAccuracy = stages.reduce((sum, s) => sum + s.accuracy, 0) / stages.length;
  const totalTime = stages.reduce((sum, s) => sum + s.timeSpent, 0);
  const minutes = Math.floor(totalTime / 60);
  const seconds = totalTime % 60;

  return (
    <div className="fixed inset-0 bg-white z-50 flex items-center justify-center p-4 sm:p-8 overflow-hidden">
      {/* Monochrome confetti */}
      {confetti.slice(0, 30).map(particle => (
        <motion.div
          key={particle.id}
          className="absolute w-2 h-2 bg-black rounded-full"
          initial={{ 
            top: '-10%', 
            left: `${particle.x}%`,
            opacity: 1 
          }}
          animate={{ 
            top: '110%',
            opacity: 0,
            rotate: 360
          }}
          transition={{
            duration: 2 + Math.random() * 2,
            delay: particle.delay,
            ease: 'linear'
          }}
        />
      ))}

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-3xl w-full text-center relative z-10"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
        >
          <Trophy className="w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-4 sm:mb-6" />
        </motion.div>

        <h1 className="mb-4">Parabéns!</h1>
        <p className="text-base sm:text-xl text-gray-600 mb-8 sm:mb-12">
          Você completou toda a Trilha de Aprendizagem de Proposições Lógicas
        </p>

        {/* Overall stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-8 sm:mb-12">
          <div className="border-2 border-black rounded-lg p-4 sm:p-8">
            <Target className="w-10 h-10 mx-auto mb-4" />
            <div className="text-4xl mb-2">{totalAccuracy.toFixed(0)}%</div>
            <p className="text-gray-600">Precisão Geral</p>
            <div className="mt-4 text-sm text-gray-500">
              {stages.filter(s => s.accuracy >= 80).length} / {stages.length} estágios acima de 80%
            </div>
          </div>

          <div className="border-2 border-black rounded-lg p-4 sm:p-8">
            <Clock className="w-10 h-10 mx-auto mb-4" />
            <div className="text-4xl mb-2">
              {minutes}:{seconds.toString().padStart(2, '0')}
            </div>
            <p className="text-gray-600">Tempo Total</p>
            <div className="mt-4 text-sm text-gray-500">
              35 exercícios concluídos
            </div>
          </div>
        </div>

        {/* Stage breakdown */}
        <div className="bg-gray-50 rounded-lg p-4 sm:p-8 mb-8 sm:mb-12">
          <h3 className="mb-6">Desempenho por Estágio</h3>
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map(stageNum => {
              const stage = stageProgress[stageNum];
              return (
                <div key={stageNum} className="flex items-center gap-4">
                  <div className="w-24 sm:w-28 text-left text-sm text-gray-600">
                    Estágio {stageNum}
                  </div>
                  <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-black"
                      initial={{ width: 0 }}
                      animate={{ width: `${stage?.accuracy || 0}%` }}
                      transition={{ delay: 0.5 + stageNum * 0.1, duration: 0.5 }}
                    />
                  </div>
                  <div className="w-12 sm:w-16 text-right text-sm">
                    {stage?.accuracy.toFixed(0)}%
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-4">
          <Button 
            size="lg" 
            onClick={onRestart}
            className="w-full max-w-md mx-auto"
          >
            <RotateCcw className="w-5 h-5 mr-2" />
            Reiniciar Trilha
          </Button>
          <p className="text-sm text-gray-500">
            Desafie-se para melhorar sua pontuação!
          </p>
        </div>
      </motion.div>
    </div>
  );
}
