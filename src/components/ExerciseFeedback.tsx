import { CheckCircle, XCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface ExerciseFeedbackProps {
  isCorrect: boolean;
  explanation?: string;
}

export function ExerciseFeedback({ isCorrect, explanation }: ExerciseFeedbackProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`mt-6 p-4 rounded-lg border-2 ${
        isCorrect 
          ? 'bg-green-50 border-green-500' 
          : 'bg-red-50 border-red-500'
      }`}
    >
      <div className="flex items-start gap-3">
        {isCorrect ? (
          <CheckCircle className="w-6 h-6 flex-shrink-0 mt-0.5 text-green-600" />
        ) : (
          <XCircle className="w-6 h-6 flex-shrink-0 mt-0.5 text-red-600" />
        )}
        <div>
          <p className={`mb-2 ${isCorrect ? 'text-green-800' : 'text-red-800'}`}>
            {isCorrect ? '✔ Correto! O raciocínio lógico foi aplicado corretamente.' : '✗ Não está correto'}
          </p>
          {explanation && (
            <p className={`text-sm ${isCorrect ? 'text-green-700' : 'text-red-700'}`}>
              {explanation}
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
}