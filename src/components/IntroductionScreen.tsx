import { Button } from './ui/button';
import { BookOpen, CheckCircle, XCircle, Zap } from 'lucide-react';
import { motion } from 'motion/react';

interface IntroductionScreenProps {
  onStart: () => void;
}

export function IntroductionScreen({ onStart }: IntroductionScreenProps) {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4 sm:p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl w-full"
      >
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          >
            <BookOpen className="w-14 h-14 sm:w-16 sm:h-16 mx-auto mb-4 sm:mb-6" />
          </motion.div>
          <h1 className="mb-4">Introdução à Lógica Booleana</h1>
        </div>

        {/* Main content */}
        <div className="bg-gray-50 border-2 border-gray-200 rounded-lg p-4 sm:p-8 mb-8">
          <p className="text-base sm:text-lg mb-4 sm:mb-6 leading-relaxed">
            A Lógica Booleana é o alicerce da lógica matemática e da computação moderna. 
            Ela trabalha com dois valores possíveis — <strong>Verdadeiro (V)</strong> e <strong>Falso (F)</strong> — 
            e combina afirmações usando operadores lógicos. Esses operadores são usados para representar situações reais, 
            construir tabelas-verdade e entender relações entre proposições.
          </p>
          <p className="text-base sm:text-lg leading-relaxed">
            Na computação, a lógica booleana é aplicada em condições de decisão, circuitos digitais e expressões de programação.
          </p>
        </div>

        {/* Key concepts grid */}
        <div className="grid md:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="border-2 border-gray-200 rounded-lg p-4 sm:p-6"
          >
            <div className="flex items-center gap-3 mb-3">
              <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6" />
              <h3 className="text-lg">Verdadeiro (V)</h3>
            </div>
            <p className="text-sm text-gray-600">
              Uma proposição que pode ser confirmada como correta ou válida.
            </p>
            <div className="mt-4 bg-gray-100 rounded p-3 text-sm">
              Exemplo: "2 + 2 = 4"
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="border-2 border-gray-200 rounded-lg p-4 sm:p-6"
          >
            <div className="flex items-center gap-3 mb-3">
              <XCircle className="w-5 h-5 sm:w-6 sm:h-6" />
              <h3 className="text-lg">Falso (F)</h3>
            </div>
            <p className="text-sm text-gray-600">
              Uma proposição que pode ser confirmada como incorreta ou inválida.
            </p>
            <div className="mt-4 bg-gray-100 rounded p-3 text-sm">
              Exemplo: "O Sol é frio"
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="border-2 border-gray-200 rounded-lg p-4 sm:p-6"
          >
            <div className="flex items-center gap-3 mb-3">
              <Zap className="w-5 h-5 sm:w-6 sm:h-6" />
              <h3 className="text-lg">Operadores</h3>
            </div>
            <p className="text-sm text-gray-600">
              Conectivos que combinam proposições: ¬ (NÃO), ∧ (E), ∨ (OU), → (SE...ENTÃO).
            </p>
            <div className="mt-4 bg-gray-100 rounded p-3 text-sm">
              Exemplo: "P ∧ Q"
            </div>
          </motion.div>
        </div>

        {/* Operators table */}
        <div className="border-2 border-black rounded-lg overflow-hidden mb-12">
          <div className="bg-black text-white p-4">
            <h3 className="text-lg">Operadores Lógicos Principais</h3>
          </div>
          <div className="divide-y-2 divide-gray-200">
            <div className="grid grid-cols-3 p-4 bg-gray-50">
              <div className="text-sm">Operador</div>
              <div className="text-sm">Símbolo</div>
              <div className="text-sm">Descrição</div>
            </div>
            <div className="grid grid-cols-3 p-4">
              <div>Negação</div>
              <div className="text-xl">¬</div>
              <div className="text-sm text-gray-600">Inverte o valor lógico</div>
            </div>
            <div className="grid grid-cols-3 p-4 bg-gray-50">
              <div>Conjunção</div>
              <div className="text-xl">∧</div>
              <div className="text-sm text-gray-600">Verdadeiro se ambos forem verdadeiros</div>
            </div>
            <div className="grid grid-cols-3 p-4">
              <div>Disjunção</div>
              <div className="text-xl">∨</div>
              <div className="text-sm text-gray-600">Verdadeiro se pelo menos um for verdadeiro</div>
            </div>
            <div className="grid grid-cols-3 p-4 bg-gray-50">
              <div>Condicional</div>
              <div className="text-xl">→</div>
              <div className="text-sm text-gray-600">Se P então Q</div>
            </div>
            <div className="grid grid-cols-3 p-4">
              <div>Bicondicional</div>
              <div className="text-xl">↔</div>
              <div className="text-sm text-gray-600">Verdadeiro se ambos tiverem o mesmo valor</div>
            </div>
          </div>
        </div>

        {/* What you'll learn */}
        <div className="bg-black text-white rounded-lg p-8 mb-8">
          <h3 className="mb-6 text-xl">O que você aprenderá nesta trilha:</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-white text-black flex items-center justify-center flex-shrink-0 mt-0.5">
                1
              </div>
              <div>
                <p className="mb-1">Identificar Proposições</p>
                <p className="text-sm text-gray-300">Distinguir frases que são proposições lógicas</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-white text-black flex items-center justify-center flex-shrink-0 mt-0.5">
                2
              </div>
              <div>
                <p className="mb-1">Construir Tabelas-Verdade</p>
                <p className="text-sm text-gray-300">Calcular valores para operadores básicos</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-white text-black flex items-center justify-center flex-shrink-0 mt-0.5">
                3
              </div>
              <div>
                <p className="mb-1">Trabalhar com Equivalências</p>
                <p className="text-sm text-gray-300">Reconhecer proposições logicamente equivalentes</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-white text-black flex items-center justify-center flex-shrink-0 mt-0.5">
                4
              </div>
              <div>
                <p className="mb-1">Aplicar Leis de De Morgan</p>
                <p className="text-sm text-gray-300">Negar proposições compostas corretamente</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-white text-black flex items-center justify-center flex-shrink-0 mt-0.5">
                5
              </div>
              <div>
                <p className="mb-1">Avaliar Expressões Complexas</p>
                <p className="text-sm text-gray-300">Resolver proposições com múltiplos operadores</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-white text-black flex items-center justify-center flex-shrink-0 mt-0.5">
                6
              </div>
              <div>
                <p className="mb-1">Dominar o Operador XOR</p>
                <p className="text-sm text-gray-300">Entender o OU exclusivo e suas aplicações</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button
            size="lg"
            onClick={onStart}
            className="px-12"
          >
            Começar a Trilha
          </Button>
          <p className="text-sm text-gray-500 mt-4">
            6 estágios • 42 exercícios • Feedback instantâneo
          </p>
        </div>
      </motion.div>
    </div>
  );
}
