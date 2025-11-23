import { useState } from 'react';
import { Button } from '../ui/button';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Label } from '../ui/label';
import { ExerciseFeedback } from '../ExerciseFeedback';

interface Stage4Props {
  exerciseNumber: number;
  onAnswer: (isCorrect: boolean) => void;
  hasAnswered: boolean;
}

const exercises = [
  {
    type: 'negate-disjunction',
    question: "Escolha a negação correta de uma disjunção:",
    statement: "P ∨ Q",
    options: [
      { text: "¬P ∨ ¬Q", isCorrect: false },
      { text: "¬P ∧ ¬Q", isCorrect: true },
      { text: "P ∧ Q", isCorrect: false },
      { text: "¬(P ∧ Q)", isCorrect: false }
    ],
    answer: 1,
    explanation: "Pela Lei de De Morgan: ¬(P ∨ Q) = ¬P ∧ ¬Q. A negação de uma disjunção é uma conjunção de negações."
  },
  {
    type: 'negate-conjunction',
    question: "Negue corretamente a conjunção:",
    statement: "P ∧ Q",
    options: [
      { text: "¬P ∨ ¬Q", isCorrect: true },
      { text: "¬P ∧ ¬Q", isCorrect: false },
      { text: "P ∨ Q", isCorrect: false },
      { text: "¬(P ∨ Q)", isCorrect: false }
    ],
    answer: 0,
    explanation: "Pela Lei de De Morgan: ¬(P ∧ Q) = ¬P ∨ ¬Q. A negação de uma conjunção é uma disjunção de negações."
  },
  {
    type: 'drag-operators',
    question: "Arraste operadores para formar a negação correta de 'P ∨ Q':",
    statement: "Carlos passa no vestibular ou vai ao parque.",
    correctNegation: "Carlos não passa no vestibular e não vai ao parque.",
    options: [
      "Carlos não passa no vestibular e não vai ao parque.",
      "Carlos não passa no vestibular ou não vai ao parque.",
      "Carlos passa no vestibular e vai ao parque.",
      "Carlos não passa no vestibular."
    ],
    answer: 0,
    explanation: "Pela Lei de De Morgan, a negação de 'P ou Q' é 'não P e não Q'."
  },
  {
    type: 'de-morgan-equivalence',
    question: "Complete a equivalência segundo De Morgan:",
    statement: "¬(P ∧ Q) = ?",
    options: [
      { text: "¬P ∨ ¬Q", isCorrect: true },
      { text: "¬P ∧ ¬Q", isCorrect: false },
      { text: "P ∨ Q", isCorrect: false },
      { text: "P ∧ Q", isCorrect: false }
    ],
    answer: 0,
    explanation: "A Lei de De Morgan estabelece que ¬(P ∧ Q) = ¬P ∨ ¬Q."
  },
  {
    type: 'choose-negation',
    question: "Escolha a alternativa que representa ¬(P ∨ Q):",
    options: [
      { text: "¬P ∨ ¬Q", isCorrect: false },
      { text: "¬P ∧ ¬Q", isCorrect: true },
      { text: "P ∧ Q", isCorrect: false },
      { text: "P ∨ ¬Q", isCorrect: false }
    ],
    answer: 1,
    explanation: "Por De Morgan: ¬(P ∨ Q) = ¬P ∧ ¬Q."
  },
  {
    type: 'truth-table-negation',
    question: "Preencha a tabela-verdade de P ∨ Q e sua negação:",
    table: {
      headers: ['P', 'Q', 'P ∨ Q', '¬(P ∨ Q)'],
      rows: [
        { P: true, Q: true, or: true, answer: false },
        { P: true, Q: false, or: true, answer: false },
        { P: false, Q: true, or: true, answer: false },
        { P: false, Q: false, or: false, answer: true }
      ]
    },
    explanation: "A negação inverte todos os valores. Quando P ∨ Q é V, ¬(P ∨ Q) é F, e vice-versa."
  },
  {
    type: 'final-quiz',
    question: "Quiz final: Qual é a negação de 'Está chovendo e está frio'?",
    statement: "Está chovendo e está frio",
    options: [
      { text: "Não está chovendo e não está frio", isCorrect: false },
      { text: "Não está chovendo ou não está frio", isCorrect: true },
      { text: "Está chovendo ou está frio", isCorrect: false },
      { text: "Não está chovendo", isCorrect: false }
    ],
    answer: 1,
    explanation: "Pela Lei de De Morgan: ¬(P ∧ Q) = ¬P ∨ ¬Q. A negação é 'Não está chovendo ou não está frio'."
  }
];

export function Stage4({ exerciseNumber, onAnswer, hasAnswered }: Stage4Props) {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [tableAnswers, setTableAnswers] = useState<{ [key: number]: boolean }>({});
  const [showFeedback, setShowFeedback] = useState(false);

  const exercise = exercises[exerciseNumber];

  const checkAnswer = () => {
    if (exercise.type === 'truth-table-negation') {
      return exercise.table.rows.every((row: any, idx: number) => 
        tableAnswers[idx] === row.answer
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
    if (exercise.type === 'truth-table-negation') {
      return Object.keys(tableAnswers).length === exercise.table.rows.length;
    } else {
      return selectedAnswer !== null;
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h3 className="mb-4">Estágio 4 – Negação e Leis de De Morgan</h3>
        <p className="text-gray-600">{exercise.question}</p>
      </div>

      {exercise.statement && (
        <div className="bg-gray-50 border-2 border-gray-200 rounded-lg p-6 mb-8">
          <p className="text-center text-lg">"{exercise.statement}"</p>
        </div>
      )}

      {exercise.correctNegation && (
        <div className="bg-green-50 border-2 border-gray-300 rounded-lg p-4 mb-8">
          <p className="text-sm text-gray-600 mb-1">Negação esperada:</p>
          <p className="text-center">"{exercise.correctNegation}"</p>
        </div>
      )}

      {exercise.type === 'truth-table-negation' && (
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
                  <td className="p-3 text-center border-l-0">
                    {row.P ? 'V' : 'F'}
                  </td>
                  <td className="p-3 text-center border-l-2 border-black">
                    {row.Q ? 'V' : 'F'}
                  </td>
                  <td className="p-3 text-center border-l-2 border-black">
                    {row.or ? 'V' : 'F'}
                  </td>
                  <td className="p-3 border-l-2 border-black">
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
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {exercise.type !== 'truth-table-negation' && (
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
