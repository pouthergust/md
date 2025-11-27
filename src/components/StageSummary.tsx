import { CheckCircle, XCircle, Clock, Target } from 'lucide-react';
import { Button } from './ui/button';
import { motion } from 'motion/react';

interface StageSummaryProps {
  stageNumber: number;
  answers: { correct: boolean }[];
  timeSpent: number;
  onClose: () => void;
  onFinish: () => void;
}

export function StageSummary({
  stageNumber,
  answers,
  timeSpent,
  onClose,
  onFinish
}: StageSummaryProps) {
  const correctCount = answers.filter(a => a.correct).length;
  const accuracy = (correctCount / answers.length) * 100;
  const minutes = Math.floor(timeSpent / 60);
  const seconds = timeSpent % 60;

  return (
    <div className="fixed inset-0 bg-white z-50 flex items-center justify-center p-4 sm:p-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl w-full text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
        >
          <CheckCircle className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4 sm:mb-6" />
        </motion.div>

        <h2 className="mb-4">Estágio {stageNumber} Concluído!</h2>
        <p className="text-gray-600 mb-12">
          Ótimo trabalho! Veja como você se saiu:
        </p>

        {/* Stats grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-8 sm:mb-12">
          <div className="border-2 border-gray-200 rounded-lg p-6">
            <Target className="w-8 h-8 mx-auto mb-3 text-gray-700" />
            <div className="text-3xl mb-2">{accuracy.toFixed(0)}%</div>
            <p className="text-sm text-gray-600">Precisão</p>
            <p className="text-xs text-gray-500 mt-2">
              {correctCount} de {answers.length} corretas
            </p>
          </div>

          <div className="border-2 border-gray-200 rounded-lg p-6">
            <Clock className="w-8 h-8 mx-auto mb-3 text-gray-700" />
            <div className="text-3xl mb-2">
              {minutes}:{seconds.toString().padStart(2, '0')}
            </div>
            <p className="text-sm text-gray-600">Tempo Gasto</p>
            <p className="text-xs text-gray-500 mt-2">
              {(timeSpent / answers.length).toFixed(0)}s por exercício
            </p>
          </div>
        </div>

        {/* Exercise breakdown */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-8 sm:mb-12">
          {answers.map((answer, index) => (
            <motion.div
              key={index}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3 + index * 0.05 }}
              className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center ${
                answer.correct ? 'bg-black text-white' : 'bg-gray-300'
              }`}
            >
              {answer.correct ? (
                <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5" />
              ) : (
                <XCircle className="w-4 h-4 sm:w-5 sm:h-5" />
              )}
            </motion.div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-4 justify-center">
          <Button variant="outline" onClick={onClose}>
            Voltar à Trilha
          </Button>
          <Button onClick={onFinish}>
            Continuar
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
