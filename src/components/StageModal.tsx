import { useState, useEffect } from 'react';
import { X, ArrowLeft, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { Stage1 } from './stages/Stage1';
import { Stage2 } from './stages/Stage2';
import { Stage3 } from './stages/Stage3';
import { Stage4 } from './stages/Stage4';
import { Stage5 } from './stages/Stage5';
import { Stage6 } from './stages/Stage6';
import { StageSummary } from './StageSummary';
import { motion, AnimatePresence } from 'motion/react';

interface StageModalProps {
  stageNumber: number;
  onClose: () => void;
  onComplete: (stageNumber: number, accuracy: number, timeSpent: number) => void;
}

export function StageModal({ stageNumber, onClose, onComplete }: StageModalProps) {
  const [currentExercise, setCurrentExercise] = useState(0);
  const [answers, setAnswers] = useState<{ correct: boolean }[]>([]);
  const [showSummary, setShowSummary] = useState(false);
  const [startTime] = useState(Date.now());

  const totalExercises = 7;

  const handleAnswer = (isCorrect: boolean) => {
    setAnswers(prev => [...prev, { correct: isCorrect }]);
  };

  const handleNext = () => {
    if (currentExercise < totalExercises - 1) {
      setCurrentExercise(prev => prev + 1);
    } else {
      setShowSummary(true);
    }
  };

  const handleBack = () => {
    if (currentExercise > 0) {
      setCurrentExercise(prev => prev - 1);
    }
  };

  const handleFinish = () => {
    const accuracy = (answers.filter(a => a.correct).length / totalExercises) * 100;
    const timeSpent = Math.floor((Date.now() - startTime) / 1000);
    onComplete(stageNumber, accuracy, timeSpent);
  };

  const stageComponents = {
    1: Stage1,
    2: Stage2,
    3: Stage3,
    4: Stage4,
    5: Stage5,
    6: Stage6
  };

  const StageComponent = stageComponents[stageNumber as keyof typeof stageComponents];

  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  if (showSummary) {
    return (
      <StageSummary
        stageNumber={stageNumber}
        answers={answers}
        timeSpent={Math.floor((Date.now() - startTime) / 1000)}
        onClose={onClose}
        onFinish={handleFinish}
      />
    );
  }

  return (
    <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
      <div className="min-h-screen p-4 sm:p-8 pb-[env(safe-area-inset-bottom)]">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 sm:mb-8 sticky top-0 bg-white z-10 py-2">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
            >
              <X className="w-5 h-5" />
            </Button>
            <div>
              <h2>Estágio {stageNumber}</h2>
              <p className="text-sm text-gray-600">
                Exercício {currentExercise + 1} de {totalExercises}
              </p>
            </div>
          </div>
          <div className="text-sm text-gray-600">
            {answers.filter(a => a.correct).length} / {answers.length} corretas
          </div>
        </div>

        {/* Progress bar */}
        <div className="mb-8 h-1 bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-black"
            initial={{ width: 0 }}
            animate={{ width: `${((currentExercise + 1) / totalExercises) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>

        {/* Exercise content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentExercise}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <StageComponent
              exerciseNumber={currentExercise}
              onAnswer={handleAnswer}
              hasAnswered={currentExercise < answers.length}
            />
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8 sm:mt-12 sticky bottom-0 bg-white py-4 mt-4">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={currentExercise === 0}
            className="h-11 px-4 text-sm"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>
          <Button
            onClick={handleNext}
            disabled={currentExercise >= answers.length}
            className="h-11 px-4 text-sm"
          >
            {currentExercise === totalExercises - 1 ? 'Finalizar' : 'Próximo'}
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}
