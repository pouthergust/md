import { useState } from 'react';
import { Button } from '../ui/button';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Label } from '../ui/label';
import { ExerciseFeedback } from '../ExerciseFeedback';

interface Stage3Props {
  exerciseNumber: number;
  onAnswer: (isCorrect: boolean) => void;
  hasAnswered: boolean;
}

const exercises = [
  {
    type: 'identify',
    question: "Identifique a proposição condicional:",
    options: [
      { text: "Maria é alta e inteligente.", isConditional: false },
      { text: "Se chove, então a rua molha.", isConditional: true },
      { text: "João estuda ou trabalha.", isConditional: false },
      { text: "Não está frio.", isConditional: false }
    ],
    answer: 1,
    explanation: "A proposição 'Se chove, então a rua molha' tem a forma P → Q, que é uma condicional."
  },
  {
    type: 'complete-table',
    question: "Complete a tabela-verdade de P → Q:",
    table: {
      headers: ['P', 'Q', 'P → Q'],
      rows: [
        { P: true, Q: true, answer: true },
        { P: true, Q: false, answer: false },
        { P: false, Q: true, answer: true },
        { P: false, Q: false, answer: true }
      ]
    },
    explanation: "A condicional P → Q só é falsa quando P é verdadeiro e Q é falso. Nos outros casos é verdadeira."
  },
  {
    type: 'contrapositive-table',
    question: "Determine os valores de ¬Q → ¬P:",
    statement: "Se P → Q é dada, a contrapositiva ¬Q → ¬P tem os mesmos valores",
    table: {
      headers: ['P', 'Q', '¬Q', '¬P', '¬Q → ¬P'],
      rows: [
        { P: true, Q: true, negQ: false, negP: false, answer: true },
        { P: true, Q: false, negQ: true, negP: false, answer: false },
        { P: false, Q: true, negQ: false, negP: true, answer: true },
        { P: false, Q: false, negQ: true, negP: true, answer: true }
      ]
    },
    explanation: "A contrapositiva ¬Q → ¬P é logicamente equivalente a P → Q. Ambas têm a mesma tabela-verdade."
  },
  {
    type: 'match',
    question: "Relacione as proposições equivalentes:",
    pairs: [
      { original: "Se chove, então a rua molha", contrapositive: "Se a rua não molha, então não choveu" }
    ],
    options: [
      "Se a rua molha, então chove",
      "Se a rua não molha, então não choveu",
      "Se não chove, então a rua não molha",
      "Chove e a rua molha"
    ],
    answer: 1,
    explanation: "A contrapositiva de 'Se P, então Q' é 'Se não Q, então não P', que é logicamente equivalente."
  },
  {
    type: 'contrapositive',
    question: "Escolha a contrapositiva correta de: 'Se estudo, então passo na prova'",
    options: [
      { text: "Se passo na prova, então estudo", isCorrect: false },
      { text: "Se não passo na prova, então não estudo", isCorrect: true },
      { text: "Se não estudo, então não passo na prova", isCorrect: false },
      { text: "Estudo e passo na prova", isCorrect: false }
    ],
    answer: 1,
    explanation: "A contrapositiva de 'P → Q' é '¬Q → ¬P'. Portanto: 'Se não passo na prova, então não estudo'."
  },
  {
    type: 'equivalence-table',
    question: "Preencha a tabela de equivalência entre P → Q e ¬P ∨ Q:",
    table: {
      headers: ['P', 'Q', 'P → Q', '¬P ∨ Q'],
      rows: [
        { P: true, Q: true, impl: true, answer: true },
        { P: true, Q: false, impl: false, answer: false },
        { P: false, Q: true, impl: true, answer: true },
        { P: false, Q: false, impl: true, answer: true }
      ]
    },
    explanation: "P → Q é logicamente equivalente a ¬P ∨ Q. As duas colunas devem ter valores idênticos."
  },
  {
    type: 'scenario',
    question: "Cenário lógico: 'Se está sol, vou à praia.' Hoje não fui à praia. O que podemos concluir?",
    options: [
      { text: "Está sol", isCorrect: false },
      { text: "Não está sol", isCorrect: true },
      { text: "Pode ou não estar sol", isCorrect: false },
      { text: "Vou à praia amanhã", isCorrect: false }
    ],
    answer: 1,
    explanation: "Pela contrapositiva: Se P → Q e ¬Q é verdadeiro, então ¬P também é. Como não fui à praia (¬Q), então não está sol (¬P)."
  }
];

export function Stage3({ exerciseNumber, onAnswer, hasAnswered }: Stage3Props) {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [tableAnswers, setTableAnswers] = useState<{ [key: number]: boolean }>({});
  const [showFeedback, setShowFeedback] = useState(false);

  const exercise = exercises[exerciseNumber];

  const checkAnswer = () => {
    if (exercise.type === 'complete-table' || exercise.type === 'contrapositive-table' || exercise.type === 'equivalence-table') {
      return exercise.table.rows.every((row: any, idx: number) => 
        tableAnswers[idx] === row.answer || tableAnswers[idx] === row.impl
      );
    } else {
      return selectedAnswer === exercise.answer;
    }
  };

  const handleSubmit = () => {
    const isCorrect = checkAnswer();
    setShowFeedback(true);
    onAnswer(isCorrect);
  };

  const canSubmit = () => {
    if (exercise.type === 'complete-table' || exercise.type === 'contrapositive-table' || exercise.type === 'equivalence-table') {
      return Object.keys(tableAnswers).length === exercise.table.rows.length;
    } else {
      return selectedAnswer !== null;
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h3 className="mb-4">Estágio 3 – Equivalências e Condicionais</h3>
        <p className="text-gray-600">{exercise.question}</p>
      </div>

      {exercise.statement && (
        <div className="bg-gray-50 border-2 border-gray-200 rounded-lg p-6 mb-8">
          <p className="text-center">{exercise.statement}</p>
        </div>
      )}

      {(exercise.type === 'complete-table' || exercise.type === 'contrapositive-table' || exercise.type === 'equivalence-table') && (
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

      {(exercise.type === 'identify' || exercise.type === 'match' || exercise.type === 'contrapositive' || exercise.type === 'scenario') && (
        <RadioGroup 
          value={selectedAnswer?.toString() || ''} 
          onValueChange={(v) => setSelectedAnswer(parseInt(v))}
          disabled={hasAnswered}
          className="space-y-3 mb-8"
        >
          {exercise.options?.map((option: any, idx: number) => (
            <div 
              key={idx}
              className="flex items-center space-x-2 p-4 border-2 border-gray-200 rounded-lg hover:border-black transition-colors"
            >
              <RadioGroupItem value={idx.toString()} id={`opt-${idx}`} />
              <Label htmlFor={`opt-${idx}`} className="flex-1 cursor-pointer">
                {option.text || option}
              </Label>
            </div>
          ))}
        </RadioGroup>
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
