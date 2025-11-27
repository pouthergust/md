import { useState } from 'react';
import { Button } from '../ui/button';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Label } from '../ui/label';
import { ExerciseFeedback } from '../ExerciseFeedback';

interface Stage1Props {
  exerciseNumber: number;
  onAnswer: (isCorrect: boolean) => void;
  hasAnswered: boolean;
}

const exercises = [
  {
    type: 'classify',
    sentence: "Que dia lindo!",
    isProposition: false,
    explanation: "Esta é uma frase exclamativa e não pode ser classificada como verdadeira ou falsa. Portanto, não é uma proposição."
  },
  {
    type: 'classify',
    sentence: "Escreva uma carta de amor.",
    isProposition: false,
    explanation: "Esta é uma frase imperativa (comando) e não pode ter valor lógico de verdade ou falsidade."
  },
  {
    type: 'classify',
    sentence: "Marcela é professora de matemática.",
    isProposition: true,
    explanation: "Esta é uma frase declarativa que pode ser verdadeira ou falsa. Portanto, é uma proposição."
  },
  {
    type: 'classify',
    sentence: "Todos os gatos são mamíferos.",
    isProposition: true,
    explanation: "Esta é uma frase declarativa que pode ser avaliada como verdadeira. É uma proposição."
  },
  {
    type: 'select-declarative',
    question: "Selecione as frases declarativas:",
    options: [
      { text: "O céu é azul.", isDeclarative: true },
      { text: "Que horas são?", isDeclarative: false },
      { text: "Feche a porta!", isDeclarative: false },
      { text: "2 + 2 = 4", isDeclarative: true }
    ],
    correctIndexes: [0, 3],
    explanation: "Frases declarativas são afirmações que podem ser verdadeiras ou falsas. Interrogativas e imperativas não são proposições."
  },
  {
    type: 'table',
    question: "Complete a tabela classificando cada frase:",
    sentences: [
      { text: "Vá embora!", type: "imperativa" },
      { text: "Paris é a capital da França.", type: "declarativa" },
      { text: "Você gosta de música?", type: "interrogativa" }
    ],
    explanation: "Apenas frases declarativas podem ser proposições lógicas."
  },
  {
    type: 'quiz',
    question: "Qual das seguintes frases NÃO é uma proposição?",
    options: [
      { text: "A Terra é plana.", isProposition: true },
      { text: "Saia daqui!", isProposition: false },
      { text: "O Brasil fica na América do Sul.", isProposition: true },
      { text: "3 é menor que 5.", isProposition: true }
    ],
    answer: 1,
    explanation: "'Saia daqui!' é um comando (imperativa) e não pode ser classificada como verdadeira ou falsa."
  }
];

export function Stage1({ exerciseNumber, onAnswer, hasAnswered }: Stage1Props) {
  const [selectedAnswer, setSelectedAnswer] = useState<string | number>('');
  const [selectedOptions, setSelectedOptions] = useState<number[]>([]);
  const [tableAnswers, setTableAnswers] = useState<{[key: number]: string}>({});
  const [showFeedback, setShowFeedback] = useState(false);

  const exercise = exercises[exerciseNumber];

  const checkAnswer = () => {
    if (exercise.type === 'classify') {
      return selectedAnswer === (exercise.isProposition ? 'yes' : 'no');
    } else if (exercise.type === 'select-declarative') {
      const correct = exercise.correctIndexes || [];
      return correct.length === selectedOptions.length && 
             correct.every(idx => selectedOptions.includes(idx));
    } else if (exercise.type === 'table') {
      return exercise.sentences?.every((s, idx) => tableAnswers[idx] === s.type) || false;
    } else if (exercise.type === 'quiz') {
      return selectedAnswer === exercise.answer;
    }
    return false;
  };

  const handleSubmit = () => {
    const isCorrect = checkAnswer();
    setShowFeedback(true);
    onAnswer(isCorrect);
  };

  const toggleOption = (index: number) => {
    if (hasAnswered) return;
    setSelectedOptions(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const canSubmit = () => {
    if (exercise.type === 'classify' || exercise.type === 'quiz') {
      return selectedAnswer !== '';
    } else if (exercise.type === 'select-declarative') {
      return selectedOptions.length > 0;
    } else if (exercise.type === 'table') {
      return Object.keys(tableAnswers).length === exercise.sentences?.length;
    }
    return false;
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h3 className="mb-4">Estágio 1 – Identificação de Proposições</h3>
        <p className="text-gray-600">
          {exercise.type === 'classify' 
            ? 'Determine se a seguinte frase é uma proposição (uma afirmação que pode ser verdadeira ou falsa).'
            : exercise.question || 'Classifique as frases apresentadas.'}
        </p>
      </div>

      {(exercise.type === 'classify' || exercise.type === 'quiz') && (
        <>
          {exercise.sentence && (
            <div className="bg-gray-50 border-2 border-gray-200 rounded-lg p-4 sm:p-8 mb-8">
              <p className="text-lg sm:text-xl text-center">"{exercise.sentence}"</p>
            </div>
          )}

          <div className="mb-8">
            {exercise.type === 'classify' ? (
              <>
                <p className="mb-4">Isto é uma proposição?</p>
                <RadioGroup 
                  value={selectedAnswer as string} 
                  onValueChange={setSelectedAnswer}
                  disabled={hasAnswered}
                >
                  <div className="flex items-center space-x-2 p-4 border-2 border-gray-200 rounded-lg hover:border-black transition-colors">
                    <RadioGroupItem value="yes" id="yes" />
                    <Label htmlFor="yes" className="flex-1 cursor-pointer">
                      Sim – Esta é uma proposição
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2 p-4 border-2 border-gray-200 rounded-lg hover:border-black transition-colors">
                    <RadioGroupItem value="no" id="no" />
                    <Label htmlFor="no" className="flex-1 cursor-pointer">
                      Não – Esta não é uma proposição
                    </Label>
                  </div>
                </RadioGroup>
              </>
            ) : (
              <RadioGroup 
                value={selectedAnswer.toString()} 
                onValueChange={(v) => setSelectedAnswer(parseInt(v))}
                disabled={hasAnswered}
                className="space-y-3"
              >
                {exercise.options?.map((option, idx) => (
                  <div 
                    key={idx}
                    className="flex items-center space-x-2 p-4 border-2 border-gray-200 rounded-lg hover:border-black transition-colors"
                  >
                    <RadioGroupItem value={idx.toString()} id={`opt-${idx}`} />
                    <Label htmlFor={`opt-${idx}`} className="flex-1 cursor-pointer">
                      {option.text}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            )}
          </div>
        </>
      )}

      {exercise.type === 'select-declarative' && (
        <div className="mb-8 space-y-3">
          {exercise.options?.map((option, idx) => (
            <button
              key={idx}
              onClick={() => toggleOption(idx)}
              disabled={hasAnswered}
              className={`w-full p-4 border-2 rounded-lg text-left transition-all ${
                selectedOptions.includes(idx)
                  ? 'border-black bg-gray-50'
                  : 'border-gray-200 hover:border-gray-400'
              } ${hasAnswered ? 'opacity-50' : ''}`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                  selectedOptions.includes(idx) ? 'bg-black border-black' : 'border-gray-400'
                }`}>
                  {selectedOptions.includes(idx) && (
                    <div className="w-2 h-2 bg-white rounded-sm" />
                  )}
                </div>
                <span>{option.text}</span>
              </div>
            </button>
          ))}
          <p className="text-sm text-gray-500 mt-2">Selecione todas as opções corretas</p>
        </div>
      )}

      {exercise.type === 'table' && (
        <div className="mb-8">
          <div className="space-y-4">
            {exercise.sentences?.map((sentence, idx) => (
              <div key={idx} className="border-2 border-gray-200 rounded-lg p-4">
                <p className="mb-3">"{sentence.text}"</p>
                <div className="flex gap-2">
                  {['declarativa', 'interrogativa', 'imperativa', 'exclamativa'].map(type => (
                    <button
                      key={type}
                      onClick={() => !hasAnswered && setTableAnswers({...tableAnswers, [idx]: type})}
                      disabled={hasAnswered}
                      className={`px-4 py-2 border-2 rounded transition-all text-sm ${
                        tableAnswers[idx] === type
                          ? 'border-black bg-gray-50'
                          : 'border-gray-200 hover:border-gray-400'
                      } ${hasAnswered ? 'opacity-50' : ''}`}
                    >
                      {type.charAt(0).toUpperCase() + type.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
            ))}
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
