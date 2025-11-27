import { useState } from 'react';
import { Button } from '../ui/button';
import { ExerciseFeedback } from '../ExerciseFeedback';

interface Stage5Props {
  exerciseNumber: number;
  onAnswer: (isCorrect: boolean) => void;
  hasAnswered: boolean;
}

const exercises = [
  {
    type: 'complete-table',
    question: "Complete a tabela-verdade de (P ∨ ¬Q):",
    expression: "(P ∨ ¬Q)",
    table: {
      headers: ['P', 'Q', '¬Q', 'P ∨ ¬Q'],
      rows: [
        { P: true, Q: true, negQ: false, answer: true },
        { P: true, Q: false, negQ: true, answer: true },
        { P: false, Q: true, negQ: false, answer: false },
        { P: false, Q: false, negQ: true, answer: true }
      ]
    },
    explanation: "Primeiro negamos Q, depois fazemos a disjunção com P. É verdadeiro quando pelo menos um dos dois é verdadeiro."
  },
  {
    type: 'complete-table',
    question: "Monte a tabela de (¬R ∨ S):",
    expression: "(¬R ∨ S)",
    table: {
      headers: ['R', 'S', '¬R', '¬R ∨ S'],
      rows: [
        { R: true, S: true, negR: false, answer: true },
        { R: true, S: false, negR: false, answer: false },
        { R: false, S: true, negR: true, answer: true },
        { R: false, S: false, negR: true, answer: true }
      ]
    },
    explanation: "Negamos R primeiro, depois fazemos a disjunção com S. É verdadeiro quando ¬R ou S (ou ambos) são verdadeiros."
  },
  {
    type: 'biconditional',
    question: "Analise a bicondicional: quando (P ∨ ¬Q) ↔ (¬R ∨ S) é verdadeira?",
    options: [
      { text: "Quando ambos os lados têm o mesmo valor lógico", isCorrect: true },
      { text: "Quando ambos os lados são verdadeiros", isCorrect: false },
      { text: "Quando ambos os lados são falsos", isCorrect: false },
      { text: "Quando os lados têm valores diferentes", isCorrect: false }
    ],
    answer: 0,
    explanation: "A bicondicional (↔) é verdadeira quando ambos os lados têm o mesmo valor: ambos V ou ambos F."
  },
  {
    type: 'evaluate',
    question: "Para P=V, Q=V, R=F, S=V, determine o valor de (P ∨ ¬Q) ↔ (¬R ∨ S):",
    breakdown: [
      { step: "P ∨ ¬Q = V ∨ F", result: "V" },
      { step: "¬R ∨ S = V ∨ V", result: "V" },
      { step: "V ↔ V", result: "V" }
    ],
    answer: true,
    explanation: "(P ∨ ¬Q) = V e (¬R ∨ S) = V. Como ambos são V, a bicondicional V ↔ V = V."
  },
  {
    type: 'complex-eval',
    question: "Identifique o valor lógico final: (V ∧ ¬F) → (F ∨ V)",
    breakdown: [
      { step: "(V ∧ ¬F) = (V ∧ V)", result: "V" },
      { step: "(F ∨ V)", result: "V" },
      { step: "V → V", result: "V" }
    ],
    answer: true,
    explanation: "Primeiro: (V ∧ V) = V. Segundo: (F ∨ V) = V. Finalmente: V → V = V."
  },
  {
    type: 'real-situation',
    question: "Aplicação real: 'Se João estuda OU Maria trabalha, ENTÃO ambos passam na prova.' João não estuda, Maria trabalha, e ambos passaram. A proposição é verdadeira?",
    statement: "(João estuda ∨ Maria trabalha) → (ambos passam)",
    options: [
      { text: "Verdadeira", isCorrect: true },
      { text: "Falsa", isCorrect: false }
    ],
    answer: 0,
    explanation: "(F ∨ V) = V (Maria trabalha). Ambos passam = V. Então V → V = V. A proposição é verdadeira."
  },
  {
    type: 'final-quiz',
    question: "Quiz final: Para P=F, Q=V, R=V, avalie: ¬(P ∧ Q) ∨ R",
    breakdown: [
      { step: "P ∧ Q = F ∧ V", result: "F" },
      { step: "¬F", result: "V" },
      { step: "V ∨ R = V ∨ V", result: "V" }
    ],
    answer: true,
    explanation: "(P ∧ Q) = F, então ¬F = V. Depois V ∨ V = V."
  }
];

export function Stage5({ exerciseNumber, onAnswer, hasAnswered }: Stage5Props) {
  const [selectedAnswer, setSelectedAnswer] = useState<boolean | number | null>(null);
  const [tableAnswers, setTableAnswers] = useState<{ [key: number]: boolean }>({});
  const [showFeedback, setShowFeedback] = useState(false);

  const exercise = exercises[exerciseNumber];

  const checkAnswer = () => {
    if (exercise.type === 'complete-table') {
      return exercise.table.rows.every((row: any, idx: number) => 
        tableAnswers[idx] === row.answer
      );
    } else if (exercise.type === 'biconditional' || exercise.type === 'real-situation') {
      return selectedAnswer === exercise.answer;
    } else if (exercise.type === 'evaluate' || exercise.type === 'complex-eval' || exercise.type === 'final-quiz') {
      return selectedAnswer === exercise.answer;
    }
    return false;
  };

  const handleSubmit = () => {
    const isCorrect = checkAnswer();
    setShowFeedback(true);
    onAnswer(isCorrect);
  };

  const canSubmit = () => {
    if (exercise.type === 'complete-table') {
      return Object.keys(tableAnswers).length === exercise.table.rows.length;
    } else {
      return selectedAnswer !== null;
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h3 className="mb-4">Estágio 5 – Proposições Compostas e Avaliação Final</h3>
        <p className="text-gray-600">{exercise.question}</p>
      </div>

      {exercise.expression && (
        <div className="bg-gray-50 border-2 border-gray-200 rounded-lg p-6 mb-8">
          <p className="text-2xl text-center">{exercise.expression}</p>
        </div>
      )}

      {exercise.statement && (
        <div className="bg-blue-50 border-2 border-gray-300 rounded-lg p-6 mb-8">
          <p className="text-center">{exercise.statement}</p>
        </div>
      )}

      {exercise.breakdown && (
        <div className="mb-8 bg-gray-50 border border-gray-300 rounded-lg p-6">
          <p className="text-sm mb-3">💡 Passos de avaliação:</p>
          <div className="space-y-2">
            {exercise.breakdown.map((step: any, idx: number) => (
              <div key={idx} className="flex items-center gap-3 text-sm">
                <span className="text-gray-600">{idx + 1}.</span>
                <span className="flex-1">{step.step}</span>
                <span className="px-2 py-1 bg-white rounded border border-gray-300">
                  = {step.result}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {exercise.type === 'complete-table' && (
        <div className="mb-8 overflow-x-auto">
          <table className="w-full border-2 border-black">
            <thead>
              <tr className="bg-black text-white">
                {exercise.table.headers.map((header: string, idx: number) => (
                  <th key={idx} className="p-3 border-r-2 border-white last:border-r-0 text-sm">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {exercise.table.rows.map((row: any, rowIdx: number) => (
                <tr key={rowIdx} className="border-t-2 border-black">
                  {Object.entries(row).map(([key, value], cellIdx) => {
                    if (key === 'answer') {
                      return (
                        <td key={cellIdx} className="p-3 border-l-2 border-black">
                          <div className="flex gap-2 justify-center">
                            <button
                              onClick={() => !hasAnswered && setTableAnswers({ ...tableAnswers, [rowIdx]: true })}
                              disabled={hasAnswered}
                              className={`px-4 py-2 border-2 rounded transition-all ${
                                tableAnswers[rowIdx] === true
                                  ? 'border-black bg-gray-50'
                                  : 'border-gray-200 hover:border-gray-400'
                              } ${hasAnswered ? 'opacity-50' : ''}`}
                            >
                              V
                            </button>
                            <button
                              onClick={() => !hasAnswered && setTableAnswers({ ...tableAnswers, [rowIdx]: false })}
                              disabled={hasAnswered}
                              className={`px-4 py-2 border-2 rounded transition-all ${
                                tableAnswers[rowIdx] === false
                                  ? 'border-black bg-gray-50'
                                  : 'border-gray-200 hover:border-gray-400'
                              } ${hasAnswered ? 'opacity-50' : ''}`}
                            >
                              F
                            </button>
                          </div>
                        </td>
                      );
                    } else if (key !== 'answer') {
                      return (
                        <td key={cellIdx} className="p-3 text-center border-l-2 border-black first:border-l-0">
                          {typeof value === 'boolean' ? (value ? 'V' : 'F') : ''}
                        </td>
                      );
                    }
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {(exercise.type === 'biconditional' || exercise.type === 'real-situation') && exercise.options && (
        <div className="mb-8 space-y-3">
          {exercise.options.map((option: any, idx: number) => (
            <button
              key={idx}
              onClick={() => !hasAnswered && setSelectedAnswer(idx)}
              disabled={hasAnswered}
              className={`w-full p-4 border-2 rounded-lg transition-all ${
                selectedAnswer === idx
                  ? 'border-black bg-gray-50'
                  : 'border-gray-200 hover:border-gray-400'
              } ${hasAnswered ? 'opacity-50' : ''}`}
            >
              {option.text}
            </button>
          ))}
        </div>
      )}

      {(exercise.type === 'evaluate' || exercise.type === 'complex-eval' || exercise.type === 'final-quiz') && (
        <div className="mb-8">
          <p className="mb-4">Qual é o valor lógico final?</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <button
              onClick={() => !hasAnswered && setSelectedAnswer(true)}
              disabled={hasAnswered}
              className={`p-4 sm:p-8 border-2 rounded-lg transition-all ${
                selectedAnswer === true
                  ? 'border-black bg-gray-50'
                  : 'border-gray-200 hover:border-gray-400'
              } ${hasAnswered ? 'opacity-50' : ''}`}
            >
              <div className="text-2xl sm:text-3xl mb-2">V</div>
              <div className="text-sm text-gray-600">Verdadeiro</div>
            </button>
            <button
              onClick={() => !hasAnswered && setSelectedAnswer(false)}
              disabled={hasAnswered}
              className={`p-4 sm:p-8 border-2 rounded-lg transition-all ${
                selectedAnswer === false
                  ? 'border-black bg-gray-50'
                  : 'border-gray-200 hover:border-gray-400'
              } ${hasAnswered ? 'opacity-50' : ''}`}
            >
              <div className="text-2xl sm:text-3xl mb-2">F</div>
              <div className="text-sm text-gray-600">Falso</div>
            </button>
          </div>
        </div>
      )}

      {!hasAnswered && (
        <Button
          onClick={handleSubmit}
          disabled={!canSubmit()}
          className="w-full"
          size="lg"
        >
          Enviar Resposta
        </Button>
      )}

      {showFeedback && (
        <ExerciseFeedback
          isCorrect={checkAnswer()}
          explanation={exercise.explanation}
        />
      )}
    </div>
  );
}
