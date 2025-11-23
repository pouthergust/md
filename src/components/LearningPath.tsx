import { Check } from 'lucide-react';

interface LearningPathProps {
  stageProgress: {
    [key: number]: {
      completed: boolean;
      accuracy: number;
      timeSpent: number;
    };
  };
  onStageClick: (stage: number) => void;
}

const stages = [
  { number: 1, title: 'Identificação de Proposições', difficulty: 'Fácil' },
  { number: 2, title: 'Operadores Básicos e Tabelas-Verdade', difficulty: 'Médio' },
  { number: 3, title: 'Condicional e Bicondicional', difficulty: 'Médio' },
  { number: 4, title: 'Equivalências Lógicas', difficulty: 'Difícil' },
  { number: 5, title: 'Negação e Leis de De Morgan', difficulty: 'Avançado' },
  { number: 6, title: 'Operador XOR (OU Exclusivo)', difficulty: 'Avançado' }
];

export function LearningPath({ stageProgress, onStageClick }: LearningPathProps) {
  return (
    <div className="max-w-6xl mx-auto">
      {/* Path visualization */}
      <div className="relative flex items-center justify-center gap-8 mb-12">
        {/* Connecting line */}
        <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-300 -translate-y-1/2 -z-10" />

        {stages.map((stage, index) => {
          const isCompleted = stageProgress[stage.number]?.completed;
          const isAccessible = index === 0 || stageProgress[stage.number - 1]?.completed;

          return (
            <div key={stage.number} className="flex flex-col items-center gap-4">
              {/* Node */}
              <button
                onClick={() => isAccessible && onStageClick(stage.number)}
                disabled={!isAccessible}
                className={`
                  relative w-20 h-20 rounded-full border-4 
                  flex items-center justify-center
                  transition-all duration-300
                  ${isCompleted 
                    ? 'bg-black border-black text-white' 
                    : isAccessible
                    ? 'bg-white border-black hover:bg-gray-100'
                    : 'bg-gray-100 border-gray-300 cursor-not-allowed'
                  }
                `}
              >
                {isCompleted ? (
                  <Check className="w-8 h-8" />
                ) : (
                  <span className="text-2xl">{stage.number}</span>
                )}
              </button>

              {/* Stage info */}
              <div className="text-center max-w-[140px]">
                <div className="mb-1">Stage {stage.number}</div>
                <p className="text-sm text-gray-600">{stage.title}</p>
                <p className="text-xs text-gray-500 mt-1">{stage.difficulty}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Progress summary */}
      <div className="text-center text-gray-600">
        <p>
          {Object.values(stageProgress).filter(s => s.completed).length} / {stages.length} estágios concluídos
        </p>
      </div>
    </div>
  );
}