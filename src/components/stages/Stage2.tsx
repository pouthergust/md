import { useState } from 'react';
import { Button } from '../ui/button';
import { ExerciseFeedback } from '../ExerciseFeedback';

interface Stage2Props {
  exerciseNumber: number;
  onAnswer: (isCorrect: boolean) => void;
  hasAnswered: boolean;
}

const exercises = [
  {
    type: 'complete-table',
    question: "Complete os valores da tabela para ¬P (NÃO P):",
    operator: '¬P',
    table: {
      headers: ['P', '¬P'],
      rows: [
        { P: true, answer: false },
        { P: false, answer: true }
      ]
    },
    explanation: "O operador de negação (¬) inverte o valor lógico: ¬V = F e ¬F = V."
  },
  {
    type: 'complete-table',
    question: "Preencha os resultados de P ∧ Q (P E Q):",
    operator: 'P ∧ Q',
    table: {
      headers: ['P', 'Q', 'P ∧ Q'],
      rows: [
        { P: true, Q: true, answer: true },
        { P: true, Q: false, answer: false },
        { P: false, Q: true, answer: false },
        { P: false, Q: false, answer: false }
      ]
    },
    explanation: "A conjunção (∧) é verdadeira apenas quando ambas as proposições são verdadeiras."
  },
  {
    type: 'complete-table',
    question: "Preencha os resultados de P ∨ Q (P OU Q):",
    operator: 'P ∨ Q',
    table: {
      headers: ['P', 'Q', 'P ∨ Q'],
      rows: [
        { P: true, Q: true, answer: true },
        { P: true, Q: false, answer: true },
        { P: false, Q: true, answer: true },
        { P: false, Q: false, answer: false }
      ]
    },
    explanation: "A disjunção (∨) é verdadeira quando pelo menos uma das proposições é verdadeira."
  },
  {
    type: 'rows',
    question: "Quantas linhas possui uma tabela-verdade com 3 variáveis (P, Q, R)?",
    answer: 8,
    options: [4, 6, 8, 9],
    explanation: "Para n proposições, você precisa de 2ⁿ linhas. Com 3 proposições: 2³ = 8 linhas."
  },
  {
    type: 'complete-table',
    question: "Complete a tabela combinando dois operadores (¬P ∧ Q):",
    operator: '¬P ∧ Q',
    table: {
      headers: ['P', 'Q', '¬P', '¬P ∧ Q'],
      rows: [
        { P: true, Q: true, negP: false, answer: false },
        { P: true, Q: false, negP: false, answer: false },
        { P: false, Q: true, negP: true, answer: true },
        { P: false, Q: false, negP: true, answer: false }
      ]
    },
    explanation: "Primeiro negamos P, depois fazemos a conjunção com Q. Só é verdadeiro quando ¬P e Q são ambos verdadeiros."
  },
  {
    type: 'drag-fill',
    question: "Qual é o valor de (V ∧ F) ∨ V?",
    answer: true,
    options: [
      { value: true, label: "Verdadeiro" },
      { value: false, label: "Falso" }
    ],
    explanation: "(V ∧ F) = F, então F ∨ V = V. A disjunção é verdadeira porque pelo menos uma parte é verdadeira."
  },
  {
    type: 'quiz',
    question: "Quiz de consolidação: Qual é o valor de ¬(V ∨ F)?",
    answer: false,
    options: [
      { value: true, label: "Verdadeiro" },
      { value: false, label: "Falso" }
    ],
    explanation: "(V ∨ F) = V, então ¬V = F."
  }
];

export function Stage2({ exerciseNumber, onAnswer, hasAnswered }: Stage2Props) {
  const [selectedAnswer, setSelectedAnswer] = useState<any>(null);
  const [tableAnswers, setTableAnswers] = useState<{ [key: number]: boolean }>({});
  const [showFeedback, setShowFeedback] = useState(false);

  const exercise = exercises[exerciseNumber];
  
  const checkAnswer = () => {
    if (exercise.type === 'rows') {
      return selectedAnswer === exercise.answer;
    } else if (exercise.type === 'complete-table') {
      return exercise.table.rows.every((row: any, idx: number) => 
        tableAnswers[idx] === row.answer
      );
    } else if (exercise.type === 'drag-fill' || exercise.type === 'quiz') {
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
    if (exercise.type === 'rows' || exercise.type === 'drag-fill' || exercise.type === 'quiz') {
      return selectedAnswer !== null;
    } else if (exercise.type === 'complete-table') {
      return Object.keys(tableAnswers).length === exercise.table.rows.length;
    }
    return false;
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h3 className="mb-4">Estágio 2 – Tabelas-Verdade e Operadores Básicos</h3>
        <p className="text-gray-600">{exercise.question}</p>
      </div>

      {exercise.type === 'rows' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-8">
          {exercise.options.map((option: number) => (
            <button
              key={option}
              onClick={() => !hasAnswered && setSelectedAnswer(option)}
              disabled={hasAnswered}
              className={`p-4 sm:p-6 border-2 rounded-lg transition-all ${
                selectedAnswer === option
                  ? 'border-black bg-gray-50'
                  : 'border-gray-200 hover:border-gray-400'
              } ${hasAnswered ? 'opacity-50' : ''}`}
            >
              <div className="text-2xl sm:text-3xl">{option}</div>
              <div className="text-sm text-gray-600 mt-2">linhas</div>
            </button>
          ))}
        </div>
      )}

      {exercise.type === 'complete-table' && (
        <div className="mb-8 overflow-x-auto">
          <table className="w-full border-2 border-black">
            <thead>
              <tr className="bg-black text-white">
                {exercise.table.headers.map((header: string, idx: number) => (
                  <th key={idx} className="p-3 border-r-2 border-white last:border-r-0">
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
                    } else if (key === 'negP') {
                      return (
                        <td key={cellIdx} className="p-3 text-center border-l-2 border-black">
                          {value ? 'V' : 'F'}
                        </td>
                      );
                    } else if (key !== 'answer') {
                      return (
                        <td key={cellIdx} className="p-3 text-center border-l-2 border-black first:border-l-0">
                          {value ? 'V' : 'F'}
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

      {(exercise.type === 'drag-fill' || exercise.type === 'quiz') && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-8">
          {exercise.options?.map((option: any) => (
            <button
              key={option.label}
              onClick={() => !hasAnswered && setSelectedAnswer(option.value)}
              disabled={hasAnswered}
              className={`p-4 sm:p-6 border-2 rounded-lg transition-all ${
                selectedAnswer === option.value
                  ? 'border-black bg-gray-50'
                  : 'border-gray-200 hover:border-gray-400'
              } ${hasAnswered ? 'opacity-50' : ''}`}
            >
              <div className="text-xl">{option.label}</div>
            </button>
          ))}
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
