import { useState } from 'react';
import { IntroductionScreen } from './components/IntroductionScreen';
import { LearningPath } from './components/LearningPath';
import { StageModal } from './components/StageModal';
import { FinalCelebration } from './components/FinalCelebration';

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [selectedStage, setSelectedStage] = useState<number | null>(null);
  const [stageProgress, setStageProgress] = useState<{
    [key: number]: {
      completed: boolean;
      accuracy: number;
      timeSpent: number;
    };
  }>({});
  const [showFinalCelebration, setShowFinalCelebration] = useState(false);

  const allStagesCompleted = Object.keys(stageProgress).length === 6 && 
    Object.values(stageProgress).every(s => s.completed);

  const handleStageComplete = (
    stageNumber: number,
    accuracy: number,
    timeSpent: number
  ) => {
    setStageProgress(prev => ({
      ...prev,
      [stageNumber]: { completed: true, accuracy, timeSpent }
    }));
    setSelectedStage(null);

    // Check if all stages are now complete
    const newProgress = {
      ...stageProgress,
      [stageNumber]: { completed: true, accuracy, timeSpent }
    };
    if (Object.keys(newProgress).length === 6) {
      setTimeout(() => setShowFinalCelebration(true), 500);
    }
  };

  const handleRestart = () => {
    setStageProgress({});
    setShowFinalCelebration(false);
  };

  // Show introduction screen first
  if (showIntro) {
    return <IntroductionScreen onStart={() => setShowIntro(false)} />;
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-16">
          <h1 className="mb-4">Trilha Interativa de Lógica Booleana</h1>
          <p className="text-gray-600">
            Domine os fundamentos da lógica booleana através de 6 estágios interativos
          </p>
        </div>

        <LearningPath
          stageProgress={stageProgress}
          onStageClick={setSelectedStage}
        />

        {selectedStage && (
          <StageModal
            stageNumber={selectedStage}
            onClose={() => setSelectedStage(null)}
            onComplete={handleStageComplete}
          />
        )}

        {showFinalCelebration && (
          <FinalCelebration
            stageProgress={stageProgress}
            onRestart={handleRestart}
          />
        )}
      </div>
    </div>
  );
}