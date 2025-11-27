import { useState } from 'react';
import { Button } from '../ui/button';
import { ExerciseFeedback } from '../ExerciseFeedback';

interface Stage6Props {
  exerciseNumber: number;
  onAnswer: (isCorrect: boolean) => void;
  hasAnswered: boolean;
}

const exercises = [
  {
    type: 'complete-table',
    question: 'Complete a tabela-verdade de P ⊕ Q:',
    expression: 'P ⊕ Q',
    intro: 'O operador OU exclusivo (XOR, ⊕) é verdadeiro apenas quando uma, e somente uma, das proposições é verdadeira. Ele é falso quando ambas são verdadeiras ou ambas falsas.',
    table: {
      headers: ['P', 'Q', 'P ⊕ Q'],
      rows: [
        { P: true, Q: true, answer: false },
        { P: true, Q: false, answer: true },
        { P: false, Q: true, answer: true },
        { P: false, Q: false, answer: false }
      ]
    },
    explanation: 'Correto! O XOR é verdadeiro apenas quando P e Q têm valores diferentes. Quando ambos são V ou ambos são F, o resultado é F.',
    errorMessage: 'Erro: O XOR é falso quando ambas as proposições são verdadeiras. Ele só é verdadeiro quando apenas uma é verdadeira.'
  },
  {
    type: 'choose-phrase',
    question: 'Escolha a frase que representa o comportamento de XOR:',
    options: [
      { text: 'P ⊕ Q é verdadeiro quando ambas as proposições são verdadeiras', isCorrect: false },
      { text: 'P ⊕ Q é verdadeiro quando apenas uma das proposições é verdadeira', isCorrect: true },
      { text: 'P ⊕ Q é verdadeiro quando pelo menos uma proposição é verdadeira', isCorrect: false },
      { text: 'P ⊕ Q é sempre falso', isCorrect: false }
    ],
    answer: 1,
    explanation: 'Correto! O raciocínio lógico foi aplicado corretamente. O XOR é verdadeiro apenas quando uma, e somente uma, das proposições é verdadeira.',
    errorMessage: 'Erro: O XOR não é igual ao OR comum. O OR (∨) é verdadeiro quando pelo menos uma é verdadeira, mas o XOR (⊕) requer que apenas uma seja verdadeira, não ambas.'
  },
  {
    type: 'compare',
    question: 'Compare os resultados entre P ∨ Q (OR) e P ⊕ Q (XOR):',
    comparison: {
      headers: ['P', 'Q', 'P ∨ Q', 'P ⊕ Q'],
      rows: [
        { P: true, Q: true, or: true, xor: false },
        { P: true, Q: false, or: true, xor: true },
        { P: false, Q: true, or: true, xor: true },
        { P: false, Q: false, or: false, xor: false }
      ],
      question: 'Quando P ∨ Q e P ⊕ Q têm resultados diferentes?'
    },
    options: [
      { text: 'Quando ambas as proposições são verdadeiras', isCorrect: true },
      { text: 'Quando ambas as proposições são falsas', isCorrect: false },
      { text: 'Quando apenas uma proposição é verdadeira', isCorrect: false },
      { text: 'Nunca têm resultados diferentes', isCorrect: false }
    ],
    answer: 0,
    explanation: 'Correto! Quando P=V e Q=V: P ∨ Q = V (OR permite ambos verdadeiros), mas P ⊕ Q = F (XOR exige apenas um verdadeiro).',
    errorMessage: 'Erro: A condicional (→) é falsa apenas quando P é verdadeira e Q é falsa. Observe a linha P=V, Q=V na tabela: OR dá V, mas XOR dá F.'
  },
  {
    type: 'identify-false',
    question: 'Identifique quando XOR é falso:',
    statement: 'Para quais valores de P e Q a expressão P ⊕ Q retorna Falso?',
    options: [
      { text: 'Quando P=V e Q=V', isCorrect: true },
      { text: 'Quando P=V e Q=F', isCorrect: false },
      { text: 'Quando P=F e Q=V', isCorrect: false },
      { text: 'Quando P=F e Q=F', isCorrect: true }
    ],
    correctIndexes: [0, 3],
    explanation: 'Correto! O XOR é falso quando ambas têm o mesmo valor lógico: ambas V ou ambas F.',
    errorMessage: 'Erro: O XOR é falso quando P e Q têm o mesmo valor (ambas V ou ambas F), não quando são diferentes.'
  },
  {
    type: 'xor-negation',
    question: 'Resolva a expressão com XOR e negação: (P ⊕ ¬Q) para P=V, Q=F',
    breakdown: [
      { step: 'Q = F', result: 'F' },
      { step: '¬Q = ¬F', result: 'V' },
      { step: 'P ⊕ ¬Q = V ⊕ V', result: 'F' }
    ],
    answer: false,
    explanation: 'Correto! Primeiro negamos Q: ¬F = V. Depois aplicamos XOR: V ⊕ V = F (ambos verdadeiros, XOR retorna falso).',
    errorMessage: 'Erro: A negação foi aplicada incorretamente. Lembre-se: ¬Q = ¬F = V. Depois, V ⊕ V = F (XOR é falso quando ambos são verdadeiros).'
  },
  {
    type: 'equivalence',
    question: 'Verifique a equivalência entre XOR e outras expressões:',
    statement: 'Qual expressão é equivalente a P ⊕ Q?',
    options: [
      { text: '(P ∨ Q) ∧ ¬(P ∧ Q)', isCorrect: true },
      { text: 'P ∨ Q', isCorrect: false },
      { text: 'P ∧ Q', isCorrect: false },
      { text: '¬(P ↔ Q)', isCorrect: false }
    ],
    answer: 0,
    explanation: 'Correto! P ⊕ Q é equivalente a (P ∨ Q) ∧ ¬(P ∧ Q), que significa "um ou outro, mas não ambos".',
    errorMessage: 'Erro: A equivalência correta é (P ∨ Q) ∧ ¬(P ∧ Q). Isso significa "pelo menos um é verdadeiro" E "não ambos são verdadeiros".'
  },
  {
    type: 'final-quiz',
    question: 'Quiz final: Para P=F, Q=V, R=V, avalie: (P ⊕ Q) ∧ R',
    breakdown: [
      { step: 'P ⊕ Q = F ⊕ V', result: 'V' },
      { step: 'R', result: 'V' },
      { step: '(P ⊕ Q) ∧ R = V ∧ V', result: 'V' }
    ],
    answer: true,
    explanation: 'Correto! P ⊕ Q = V (valores diferentes), e V ∧ V = V.',
    errorMessage: 'Erro: Primeiro calcule P ⊕ Q = F ⊕ V = V (valores diferentes). Depois, V ∧ V = V.'
  }
];

export function Stage6({ exerciseNumber, onAnswer, hasAnswered }: Stage6Props) {
  const [selectedAnswer, setSelectedAnswer] = useState<boolean | number | null>(null);
  const [tableAnswers, setTableAnswers] = useState<{ [key: number]: boolean }>({});
  const [selectedOptions, setSelectedOptions] = useState<number[]>([]);
  const [showFeedback, setShowFeedback] = useState(false);

  const exercise = exercises[exerciseNumber];

  const checkAnswer = () => {
    if (exercise.type === 'complete-table') {
      return exercise.table.rows.every((row: any, idx: number) => 
        tableAnswers[idx] === row.answer
      );
    } else if (exercise.type === 'choose-phrase' || exercise.type === 'compare' || exercise.type === 'equivalence') {
      return selectedAnswer === exercise.answer;
    } else if (exercise.type === 'identify-false') {
      const correct = exercise.correctIndexes || [];
      return correct.length === selectedOptions.length && 
             correct.every((idx: number) => selectedOptions.includes(idx));
    } else if (exercise.type === 'xor-negation' || exercise.type === 'final-quiz') {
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
    } else if (exercise.type === 'identify-false') {
      return selectedOptions.length > 0;
    } else {
      return selectedAnswer !== null;
    }
  };

  const toggleOption = (index: number) => {
    if (hasAnswered) return;
    setSelectedOptions(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const getAnswerClass = (idx: number, isUserAnswer: boolean, isCorrectAnswer: boolean) => {
    if (!hasAnswered) {
      return isUserAnswer 
        ? 'border-black bg-gray-50' 
        : 'border-gray-200 hover:border-gray-400';
    }
    
    if (isUserAnswer && !isCorrectAnswer) {
      return 'border-red-500 bg-red-50';
    }
    if (isCorrectAnswer) {
      return 'border-green-500 bg-green-50';
    }
    return 'border-gray-200';
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h3 className="mb-4">Estágio 6 – Operador XOR (OU Exclusivo)</h3>
        {exercise.intro && (
          <div className="bg-gray-50 border-2 border-gray-200 rounded-lg p-4 mb-4">
            <p className="text-sm text-gray-700">{exercise.intro}</p>
          </div>
        )}
        <p className="text-gray-600">{exercise.question}</p>
      </div>

      {exercise.expression && (
        <div className="bg-gray-50 border-2 border-gray-200 rounded-lg p-6 mb-8">
          <p className="text-2xl text-center">{exercise.expression}</p>
        </div>
      )}

      {exercise.statement && (
        <div className="bg-gray-50 border-2 border-gray-200 rounded-lg p-6 mb-6">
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
                  <td className="p-3 text-center border-r-2 border-black">
                    {row.P ? 'V' : 'F'}
                  </td>
                  <td className="p-3 text-center border-r-2 border-black">
                    {row.Q ? 'V' : 'F'}
                  </td>
                  <td className="p-3">
                    <div className="flex gap-2 justify-center">
                      <button
                        onClick={() => !hasAnswered && setTableAnswers({ ...tableAnswers, [rowIdx]: true })}
                        disabled={hasAnswered}
                        className={`px-4 py-2 border-2 rounded transition-all ${
                          hasAnswered
                            ? tableAnswers[rowIdx] === true && row.answer === true
                              ? 'border-green-500 bg-green-50'
                              : tableAnswers[rowIdx] === true && row.answer === false
                              ? 'border-red-500 bg-red-50'
                              : row.answer === true
                              ? 'border-green-500 bg-green-50'
                              : 'border-gray-200'
                            : tableAnswers[rowIdx] === true
                            ? 'border-black bg-gray-50'
                            : 'border-gray-200 hover:border-gray-400'
                        }`}
                      >
                        V
                      </button>
                      <button
                        onClick={() => !hasAnswered && setTableAnswers({ ...tableAnswers, [rowIdx]: false })}
                        disabled={hasAnswered}
                        className={`px-4 py-2 border-2 rounded transition-all ${
                          hasAnswered
                            ? tableAnswers[rowIdx] === false && row.answer === false
                              ? 'border-green-500 bg-green-50'
                              : tableAnswers[rowIdx] === false && row.answer === true
                              ? 'border-red-500 bg-red-50'
                              : row.answer === false
                              ? 'border-green-500 bg-green-50'
                              : 'border-gray-200'
                            : tableAnswers[rowIdx] === false
                            ? 'border-black bg-gray-50'
                            : 'border-gray-200 hover:border-gray-400'
                        }`}
                      >
                        F
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {exercise.comparison && (
        <div className="mb-8 overflow-x-auto">
          <table className="w-full border-2 border-black mb-4">
            <thead>
              <tr className="bg-black text-white">
                {exercise.comparison.headers.map((header: string, idx: number) => (
                  <th key={idx} className="p-3 border-r-2 border-white last:border-r-0 text-sm">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {exercise.comparison.rows.map((row: any, rowIdx: number) => (
                <tr key={rowIdx} className="border-t-2 border-black">
                  <td className="p-3 text-center border-r-2 border-black">{row.P ? 'V' : 'F'}</td>
                  <td className="p-3 text-center border-r-2 border-black">{row.Q ? 'V' : 'F'}</td>
                  <td className="p-3 text-center border-r-2 border-black">{row.or ? 'V' : 'F'}</td>
                  <td className="p-3 text-center">{row.xor ? 'V' : 'F'}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mb-4 text-sm">{exercise.comparison.question}</p>
        </div>
      )}

      {(exercise.type === 'choose-phrase' || exercise.type === 'compare' || exercise.type === 'equivalence') && exercise.options && (
        <div className="mb-8 space-y-3">
          {exercise.options.map((option: any, idx: number) => (
            <button
              key={idx}
              onClick={() => !hasAnswered && setSelectedAnswer(idx)}
              disabled={hasAnswered}
              className={`w-full p-4 border-2 rounded-lg transition-all text-left ${
                getAnswerClass(idx, selectedAnswer === idx, option.isCorrect)
              } ${hasAnswered ? '' : 'hover:border-gray-400'}`}
            >
              <div className="flex items-center gap-2">
                {hasAnswered && option.isCorrect && (
                  <span className="text-green-600">✓</span>
                )}
                {hasAnswered && selectedAnswer === idx && !option.isCorrect && (
                  <span className="text-red-600">✗</span>
                )}
                <span>{option.text}</span>
              </div>
            </button>
          ))}
        </div>
      )}

      {exercise.type === 'identify-false' && exercise.options && (
        <div className="mb-8 space-y-3">
          {exercise.options.map((option: any, idx: number) => {
            const isSelected = selectedOptions.includes(idx);
            const isCorrect = exercise.correctIndexes?.includes(idx);
            
            let borderClass = 'border-gray-200';
            if (hasAnswered) {
              if (isSelected && !isCorrect) {
                borderClass = 'border-red-500 bg-red-50';
              } else if (isCorrect) {
                borderClass = 'border-green-500 bg-green-50';
              }
            } else if (isSelected) {
              borderClass = 'border-black bg-gray-50';
            }

            return (
              <button
                key={idx}
                onClick={() => toggleOption(idx)}
                disabled={hasAnswered}
                className={`w-full p-4 border-2 rounded-lg text-left transition-all ${borderClass} ${
                  !hasAnswered ? 'hover:border-gray-400' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                    isSelected ? 'bg-black border-black' : 'border-gray-400'
                  }`}>
                    {isSelected && (
                      <div className="w-2 h-2 bg-white rounded-sm" />
                    )}
                  </div>
                  <span className="flex-1">{option.text}</span>
                  {hasAnswered && isCorrect && (
                    <span className="text-green-600 text-sm">✓</span>
                  )}
                  {hasAnswered && isSelected && !isCorrect && (
                    <span className="text-red-600 text-sm">✗</span>
                  )}
                </div>
              </button>
            );
          })}
          <p className="text-sm text-gray-500 mt-2">Selecione todas as opções corretas</p>
        </div>
      )}

      {(exercise.type === 'xor-negation' || exercise.type === 'final-quiz') && (
        <div className="mb-8">
          <p className="mb-4">Qual é o valor lógico final?</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <button
              onClick={() => !hasAnswered && setSelectedAnswer(true)}
              disabled={hasAnswered}
              className={`p-4 sm:p-8 border-2 rounded-lg transition-all ${
                hasAnswered
                  ? selectedAnswer === true && exercise.answer === true
                    ? 'border-green-500 bg-green-50'
                    : selectedAnswer === true && exercise.answer === false
                    ? 'border-red-500 bg-red-50'
                    : exercise.answer === true
                    ? 'border-green-500 bg-green-50'
                    : 'border-gray-200'
                  : selectedAnswer === true
                  ? 'border-black bg-gray-50'
                  : 'border-gray-200 hover:border-gray-400'
              }`}
            >
              <div className="text-2xl sm:text-3xl mb-2">V</div>
              <div className="text-sm text-gray-600">Verdadeiro</div>
              {hasAnswered && exercise.answer === true && (
                <div className="text-xs text-green-600 mt-2">✓ Correto</div>
              )}
            </button>
            <button
              onClick={() => !hasAnswered && setSelectedAnswer(false)}
              disabled={hasAnswered}
              className={`p-4 sm:p-8 border-2 rounded-lg transition-all ${
                hasAnswered
                  ? selectedAnswer === false && exercise.answer === false
                    ? 'border-green-500 bg-green-50'
                    : selectedAnswer === false && exercise.answer === true
                    ? 'border-red-500 bg-red-50'
                    : exercise.answer === false
                    ? 'border-green-500 bg-green-50'
                    : 'border-gray-200'
                  : selectedAnswer === false
                  ? 'border-black bg-gray-50'
                  : 'border-gray-200 hover:border-gray-400'
              }`}
            >
              <div className="text-2xl sm:text-3xl mb-2">F</div>
              <div className="text-sm text-gray-600">Falso</div>
              {hasAnswered && exercise.answer === false && (
                <div className="text-xs text-green-600 mt-2">✓ Correto</div>
              )}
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
          explanation={checkAnswer() ? exercise.explanation : exercise.errorMessage}
        />
      )}
    </div>
  );
}
