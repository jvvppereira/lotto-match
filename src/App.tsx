import { useCallback } from 'react';
import { useBets } from './hooks/useBets';
import { DrawInput } from './components/DrawInput';
import { BetList } from './components/BetList';
import { ResultBadge } from './components/ResultBadge';
import { isValidBet } from './utils/validate';

export function App() {
  const {
    bets,
    draw,
    results,
    addBet,
    removeBet,
    addNumberToBet,
    removeNumberFromBet,
    setDrawNumber,
    clearDraw,
    clearBets,
    hasValidDraw,
    getBetErrors,
  } = useBets();

  const handleClearAll = useCallback(() => {
    clearDraw();
    clearBets();
  }, [clearDraw, clearBets]);

  return (
    <div className="py-8 flex-1 px-4 flex flex-col">
      <header className="mb-8 max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 tracking-tight">Lotto Match</h1>
        <p className="text-gray-600 mt-2">
          Confira suas apostas da Mega Sena da Virada e descubra quantos números acertou.
        </p>
      </header>

      {/* Área de sorteio e resultados no topo */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="flex flex-col lg:flex-row lg:items-start lg:gap-8 gap-6">
          {/* Sorteio (esquerda) */}
          <div className="flex-1">
            <DrawInput
              draw={draw}
              onSetNumber={setDrawNumber}
              onClear={clearDraw}
              isValid={hasValidDraw}
            />
          </div>

          {/* Resultados/Acertos (direita) */}
          <div className="flex-1">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Resultados das apostas
            </h2>
            {draw.length === 0 ? (
              <p className="text-gray-500 text-sm">
                Preencha os 6 números sorteados para ver os resultados.
              </p>
            ) : results.length === 0 ? (
              <p className="text-gray-500 text-sm">
                Nenhuma cartela adicionada ainda.
              </p>
            ) : (
              <div className="space-y-3">
                {results.map((r) => {
                  const betErrors = getBetErrors(r.id);
                  const isValid = isValidBet(r.numbers);
                  return (
                    <div
                      key={r.id}
                      className={`flex items-center justify-between px-4 py-3 rounded-xl border ${
                        r.tier !== 'none'
                          ? 'bg-green-50 border-green-200'
                          : 'bg-gray-50 border-gray-200'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-medium text-gray-800">
                          Cartela #{r.id.slice(-4)}
                        </span>
                        <div className="flex gap-1">
                          {r.formattedNumbers.map((n) => (
                            <span
                              key={n}
                              className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border ${
                                draw.includes(parseInt(n, 10))
                                  ? 'bg-green-500 text-white border-green-500'
                                  : 'bg-white text-gray-600 border-gray-300'
                              }`}
                            >
                              {n}
                            </span>
                          ))}
                        </div>
                        {!isValid && (
                          <span className="text-[10px] text-red-600 bg-red-50 px-2 py-0.5 rounded">
                            {betErrors.tooFew ? 'Mínimo 6' : betErrors.duplicates ? 'Duplicados' : 'Inválido'}
                          </span>
                        )}
                      </div>
                      <ResultBadge matches={r.matches} tier={r.tier} />
                    </div>
                  );
                })}
              </div>
            )}

            {bets.length > 0 && draw.length > 0 && (
              <div className="mt-6 flex gap-2 justify-center">
                <button
                  type="button"
                  onClick={clearDraw}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 transition-colors"
                >
                  Limpar sorteio
                </button>
                <button
                  type="button"
                  onClick={handleClearAll}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 transition-colors"
                >
                  Limpar tudo
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <BetList
        bets={bets}
        drawNumbers={draw}
        onAddBet={addBet}
        onAddNumber={addNumberToBet}
        onRemoveNumber={removeNumberFromBet}
        onRemoveBet={removeBet}
        getBetErrors={getBetErrors}
      />
    </div>
  );
}

export default App;
