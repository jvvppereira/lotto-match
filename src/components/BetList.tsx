import { BetCard } from './BetCard';

interface BetListProps {
  bets: { id: string; numbers: number[] }[];
  drawNumbers: number[];
  onAddBet: () => void;
  onAddNumber: (betId: string, number: number) => void;
  onRemoveNumber: (betId: string, number: number) => void;
  onRemoveBet: (betId: string) => void;
  getBetErrors: (betId: string) => { tooFew?: boolean; duplicates?: boolean; invalid?: boolean };
}

export function BetList({
  bets,
  drawNumbers,
  onAddBet,
  onAddNumber,
  onRemoveNumber,
  onRemoveBet,
  getBetErrors,
}: BetListProps) {
  return (
    <section className="board flex-1 overflow-y-auto p-8 min-h-[400px]">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-xl font-semibold text-gray-800">Suas apostas</h2>
            <p className="text-xs text-gray-500 mt-1">
              Preencha de 6 a 15 números em cada cartela. Marque os acertos em
              verde ao preencher o sorteio.
            </p>
          </div>
          <button
            type="button"
            onClick={onAddBet}
            aria-label="Nova cartela"
            className="flex items-center gap-2 bg-accent text-white px-4 py-2.5 rounded-lg text-sm font-medium shadow-sm accent-hover-bg transition-colors active:scale-95"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            + Nova cartela
          </button>
        </div>

        {/* Grid sempre 3 colunas, com altura para mostrar ~3 linhas e scroll */}
        <div className="grid grid-cols-3 gap-6 min-h-[500px]">
          {bets.map((bet) => (
            <BetCard
              key={bet.id}
              id={bet.id}
              numbers={bet.numbers}
              drawNumbers={drawNumbers}
              onAddNumber={onAddNumber}
              onRemoveNumber={onRemoveNumber}
              onRemoveBet={onRemoveBet}
              errors={getBetErrors(bet.id)}
            />
          ))}

          {/* Card "em branco" com + para adicionar nova cartela — sempre presente */}
          <button
            type="button"
            onClick={onAddBet}
            aria-label="Adicionar nova cartela"
            className="flex flex-col items-center justify-center gap-2 p-8 rounded-8 border-2 border-dashed border-gray-400 bg-white hover:border-accent hover:bg-accent/10 transition-all duration-200 active:scale-95"
          >
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            <span className="text-sm font-medium text-gray-600 mt-2">
              Nova cartela
            </span>
          </button>
        </div>

        {bets.length === 0 && (
          <div className="mt-8 text-center text-gray-500 text-sm">
            Nenhuma cartela adicionada ainda. Clique no card <b>+ Nova cartela</b>
            para começar.
          </div>
        )}
      </div>
    </section>
  );
}
