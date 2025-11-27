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
    <div className="max-w-6xl mx-auto px-4">
      {/* Path visualization */}
      <div
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6 mb-8 sm:mb-12"
        aria-label="Trilha de estágios"
      >
        {stages.map((stage, index) => {
          const isCompleted = stageProgress[stage.number]?.completed;
          const isAccessible = index === 0 || stageProgress[stage.number - 1]?.completed;

          return (
            <div key={stage.number} className="flex flex-col items-center gap-3 sm:gap-4">
              {/* Node */}
              <button
                onClick={() => isAccessible && onStageClick(stage.number)}
                disabled={!isAccessible}
                className={`
                  relative w-16 h-16 sm:w-20 sm:h-20 rounded-full border-4 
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
                  <Check className="w-6 h-6 sm:w-8 sm:h-8" />
                ) : (
                  <span className="text-lg sm:text-2xl">{stage.number}</span>
                )}
              </button>

              {/* Stage info */}
              <div className="text-center max-w-[140px]">
                <div className="mb-1">Stage {stage.number}</div>
                <p className="text-xs sm:text-sm text-gray-600">{stage.title}</p>
                <p className="text-[11px] sm:text-xs text-gray-500 mt-1">{stage.difficulty}</p>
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
